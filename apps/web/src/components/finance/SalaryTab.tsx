import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from '@mui/material';
import { LinePlot } from '@mui/x-charts/LineChart';
import { ChartsAxis } from '@mui/x-charts/ChartsAxis';
import { ChartsGrid } from '@mui/x-charts/ChartsGrid';
import { ChartsLegend } from '@mui/x-charts/ChartsLegend';
import { ChartsDataProvider, ChartsSurface, ChartsTooltip, ChartsWrapper } from '@mui/x-charts';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useFinanceStore } from '../../store/useFinanceStore';
import { monoSx } from './finance.styles';
import { FinanceEmpty, FinanceKpiCards, FinanceSection, type FinanceKpi } from './FinanceShared';
import {
  MONTH_LABELS,
  averageOfActive,
  buildPeriods,
  formatDelta,
  formatMoney,
  formatSignedMoney,
  percentChange,
  periodDeltas,
  salaryByPeriod,
  salaryMonthlyByYear,
  sumOf,
  yearOverYear,
  type FinanceScope,
} from './finance.utils';

interface SalaryTabProps {
  scope: FinanceScope;
}

const toneOf = (change: number | null) => {
  if (change === null) return 'neutral' as const;
  return change >= 0 ? ('good' as const) : ('bad' as const);
};

const SalaryTab: React.FC<SalaryTabProps> = ({ scope }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { transactions } = useFinanceStore();

  const periods = useMemo(() => buildPeriods(scope, transactions), [scope, transactions]);
  const rows = useMemo(() => salaryByPeriod(transactions, periods, scope), [transactions, periods, scope]);

  const previousScope = typeof scope === 'number' ? scope - 1 : null;
  const previousRows = useMemo(
    () =>
      previousScope === null
        ? []
        : salaryByPeriod(transactions, buildPeriods(previousScope, []), previousScope),
    [transactions, previousScope],
  );

  const totals = rows.map((row) => row.total);
  const previousTotals = previousRows.map((row) => row.total);
  const yearTotal = sumOf(totals);
  const previousTotal = previousScope === null ? null : sumOf(previousTotals);
  const bonusTotal = sumOf(rows.map((row) => row.bonus));
  const average = averageOfActive(totals);
  const previousAverage = previousScope === null ? null : averageOfActive(previousTotals);
  const totalDelta = previousTotal === null ? null : yearTotal - previousTotal;
  const totalChange = previousTotal === null ? null : percentChange(yearTotal, previousTotal);
  const averageChange =
    average === null || previousAverage === null ? null : percentChange(average, previousAverage);
  const deltas = periodDeltas(totals);

  const comparison = previousScope === null
    ? t('finance.kpi.noComparison')
    : t('finance.kpi.vsYear', { year: previousScope, value: formatMoney(previousTotal) });

  const kpis: FinanceKpi[] = [
    {
      key: 'average',
      label: t('finance.kpi.averageSalary'),
      value: formatMoney(average),
      sub:
        previousScope === null
          ? t('finance.kpi.noComparison')
          : `${formatDelta(averageChange)} ${t('finance.kpi.vsYear', { year: previousScope, value: formatMoney(previousAverage) })}`,
      tone: toneOf(averageChange),
    },
    {
      key: 'total',
      label: t('finance.kpi.salaryTotal'),
      value: formatMoney(yearTotal),
      sub: comparison,
    },
    {
      key: 'yoy',
      label: t('finance.kpi.yoyChange'),
      value: formatSignedMoney(totalDelta),
      sub: formatDelta(totalChange),
      tone: toneOf(totalChange),
    },
    {
      key: 'bonus',
      label: t('finance.kpi.bonus'),
      value: formatMoney(bonusTotal),
      sub:
        yearTotal > 0
          ? `${((bonusTotal / yearTotal) * 100).toFixed(1)}% ${t('finance.kpi.ofSalary')}`
          : t('finance.kpi.noComparison'),
    },
  ];

  const yearSeries = useMemo(() => salaryMonthlyByYear(transactions), [transactions]);
  const otherColors = theme.chart.palette.filter((color) => color !== theme.chart.primary);

  const ledgerRows = rows
    .map((row, index) => ({
      row,
      delta: deltas[index],
      yoy: previousRows[index] ? yearOverYear(row.total, previousRows[index].total) : null,
    }))
    .filter(({ row }) => row.total > 0);

  const yoyColumns = previousScope === null ? 0 : 2;
  const signColor = (value: number | null) => {
    if (value === null) return 'text.secondary';
    return value >= 0 ? 'success.main' : 'error.main';
  };
  const numberCell = { ...monoSx, textAlign: 'right' as const };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <FinanceKpiCards items={kpis} />

      <FinanceSection title={t('finance.salary.chartTitle')}>
        {yearSeries.length > 0 ? (
          <Box sx={{ height: 360, '& svg': { overflow: 'visible !important' } }}>
            <ChartsDataProvider
              height={360}
              series={yearSeries.map((item, index) => {
                const selected = item.year === scope;
                return {
                  id: String(item.year),
                  type: 'line' as const,
                  data: item.values,
                  label: String(item.year),
                  color: selected ? theme.chart.primary : otherColors[index % otherColors.length],
                  showMark: true,
                  connectNulls: false,
                  valueFormatter: (value: number | null) => (value === null ? '' : formatMoney(value)),
                };
              })}
              xAxis={[{ scaleType: 'point', data: MONTH_LABELS, disableLine: true, disableTicks: true }]}
              yAxis={[{ disableLine: true, disableTicks: true, valueFormatter: (value: number) => formatMoney(value) }]}
              margin={{ top: 10, right: 16, bottom: 30, left: 64 }}
            >
              <ChartsWrapper>
                <ChartsLegend />
                <ChartsSurface>
                  <ChartsGrid vertical={false} horizontal />
                  <LinePlot />
                  <ChartsAxis />
                </ChartsSurface>
              </ChartsWrapper>
              <ChartsTooltip trigger="axis" />
            </ChartsDataProvider>
          </Box>
        ) : (
          <FinanceEmpty />
        )}
      </FinanceSection>

      <FinanceSection title={t('finance.salary.ledgerTitle')}>
        {ledgerRows.length === 0 ? (
          <FinanceEmpty />
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ background: 'rgba(255,255,255,0.05)' }}>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.columns.month')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>{t('finance.salary.columns.base')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>{t('finance.salary.columns.bonus')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>{t('finance.salary.columns.total')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                    {scope === 'all' ? t('finance.salary.columns.deltaPeriod') : t('finance.salary.columns.deltaMom')}
                  </TableCell>
                  {previousScope !== null && (
                    <>
                      <TableCell align="right" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                        {t('finance.salary.columns.yoyAmount', { year: previousScope })}
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                        {t('finance.salary.columns.yoyPercent', { year: previousScope })}
                      </TableCell>
                    </>
                  )}
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.columns.source')}</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.columns.note')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ledgerRows.map(({ row, delta, yoy }) => (
                  <TableRow
                    key={row.key}
                    sx={{
                      background: row.bonus > 0 ? 'rgba(6,182,212,0.06)' : 'transparent',
                      '&:hover': { background: 'rgba(255,255,255,0.02)' },
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600 }}>{row.label}</TableCell>
                    <TableCell sx={numberCell}>{formatMoney(row.base, 2)}</TableCell>
                    <TableCell sx={{ ...numberCell, color: row.bonus > 0 ? 'primary.main' : 'text.secondary' }}>
                      {formatMoney(row.bonus, 2)}
                    </TableCell>
                    <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(row.total, 2)}</TableCell>
                    <TableCell sx={{ ...numberCell, color: signColor(delta) }}>
                      {formatDelta(delta)}
                    </TableCell>
                    {previousScope !== null && (
                      <>
                        <TableCell sx={{ ...numberCell, color: signColor(yoy?.amount ?? null), whiteSpace: 'nowrap' }}>
                          {formatSignedMoney(yoy?.amount ?? null, 2)}
                        </TableCell>
                        <TableCell sx={{ ...numberCell, color: signColor(yoy?.percent ?? null), whiteSpace: 'nowrap' }}>
                          {formatDelta(yoy?.percent ?? null)}
                        </TableCell>
                      </>
                    )}
                    <TableCell sx={{ color: 'colors.subtle' }}>{row.sources.join(', ') || '—'}</TableCell>
                    <TableCell sx={{ color: 'colors.subtle' }}>{row.extras.join(', ') || '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.total')}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(sumOf(rows.map((row) => row.base)), 2)}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(bonusTotal, 2)}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700, color: 'primary.main' }}>{formatMoney(yearTotal, 2)}</TableCell>
                  <TableCell />
                  {previousScope !== null && (
                    <>
                      <TableCell sx={{ ...numberCell, fontWeight: 700, color: signColor(totalDelta), whiteSpace: 'nowrap' }}>
                        {formatSignedMoney(totalDelta, 2)}
                      </TableCell>
                      <TableCell sx={{ ...numberCell, fontWeight: 700, color: signColor(totalChange), whiteSpace: 'nowrap' }}>
                        {formatDelta(totalChange)}
                      </TableCell>
                    </>
                  )}
                  <TableCell colSpan={2} />
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.average')}</TableCell>
                  <TableCell sx={numberCell}>{formatMoney(averageOfActive(rows.map((row) => row.base)), 2)}</TableCell>
                  <TableCell sx={numberCell}>{formatMoney(averageOfActive(rows.map((row) => row.bonus)), 2)}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(average, 2)}</TableCell>
                  <TableCell colSpan={3 + yoyColumns}>
                    <Typography variant="caption" sx={{ color: 'colors.subtle' }}>
                      {t('finance.salary.averageNote')}
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        )}
      </FinanceSection>
    </Box>
  );
};

export default SalaryTab;
