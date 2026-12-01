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
import { BarPlot } from '@mui/x-charts/BarChart';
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
  averageOfActive,
  buildPeriods,
  formatDelta,
  formatMoney,
  formatSignedMoney,
  percentChange,
  periodDeltas,
  salaryByPeriod,
  sumOf,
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

  const labels = rows.map((row) => row.label);
  const hasData = yearTotal > 0 || sumOf(previousTotals) > 0;
  const showPrevious = previousScope !== null;

  const ledgerRows = rows
    .map((row, index) => ({ row, delta: deltas[index] }))
    .filter(({ row }) => row.total > 0);

  const numberCell = { ...monoSx, textAlign: 'right' as const };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <FinanceKpiCards items={kpis} />

      <FinanceSection title={t('finance.salary.chartTitle')}>
        {hasData ? (
          <Box
            sx={{
              height: 360,
              '& svg': { overflow: 'visible !important' },
              '& .MuiLineElement-root[data-series="previous"]': { strokeDasharray: '5 4' },
            }}
          >
            <ChartsDataProvider
              height={360}
              series={[
                {
                  id: 'base',
                  type: 'bar' as const,
                  data: rows.map((row) => row.base),
                  label: t('finance.salary.base'),
                  color: theme.chart.income,
                  stack: 'salary',
                },
                {
                  id: 'bonus',
                  type: 'bar' as const,
                  data: rows.map((row) => row.bonus),
                  label: t('finance.salary.bonus'),
                  color: theme.chart.primary,
                  stack: 'salary',
                },
                ...(showPrevious
                  ? [
                      {
                        id: 'previous',
                        type: 'line' as const,
                        data: previousTotals,
                        label: t('finance.salary.previous', { year: previousScope }),
                        color: theme.colors.subtle,
                        showMark: false,
                      },
                    ]
                  : []),
              ]}
              xAxis={[{ scaleType: 'band', data: labels, disableLine: true, disableTicks: true }]}
              yAxis={[{ disableLine: true, disableTicks: true, valueFormatter: (value: number) => formatMoney(value) }]}
              margin={{ top: 10, right: 16, bottom: 30, left: 56 }}
            >
              <ChartsWrapper>
                <ChartsLegend />
                <ChartsSurface>
                  <ChartsGrid vertical={false} horizontal />
                  <BarPlot />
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
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.columns.source')}</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.columns.note')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ledgerRows.map(({ row, delta }) => (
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
                    <TableCell sx={{ ...numberCell, color: delta === null ? 'text.secondary' : delta >= 0 ? 'success.main' : 'error.main' }}>
                      {formatDelta(delta)}
                    </TableCell>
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
                  <TableCell colSpan={3} />
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.salary.average')}</TableCell>
                  <TableCell sx={numberCell}>{formatMoney(averageOfActive(rows.map((row) => row.base)), 2)}</TableCell>
                  <TableCell sx={numberCell}>{formatMoney(averageOfActive(rows.map((row) => row.bonus)), 2)}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(average, 2)}</TableCell>
                  <TableCell colSpan={3}>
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
