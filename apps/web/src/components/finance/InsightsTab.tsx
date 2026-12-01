import {
  Box,
  Chip,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
} from '@mui/material';
import { BarPlot } from '@mui/x-charts/BarChart';
import { LinePlot } from '@mui/x-charts/LineChart';
import { ChartsAxis } from '@mui/x-charts/ChartsAxis';
import { ChartsGrid } from '@mui/x-charts/ChartsGrid';
import { ChartsLegend } from '@mui/x-charts/ChartsLegend';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { ChartsDataProvider, ChartsSurface, ChartsTooltip, ChartsWrapper } from '@mui/x-charts';
import dayjs from 'dayjs';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFinanceStore } from '../../store/useFinanceStore';
import CategoryPieChart from '../../analytics/components/CategoryPieChart';
import { budgetTone, elapsedMonthsInScope, periodBudget, type BudgetTone } from '../budget/budget.utils';
import { formatCurrency } from '../../utils/format.utils';
import { monoSx } from './finance.styles';
import { FinanceEmpty, FinanceKpiCards, FinanceSection, type FinanceKpi } from './FinanceShared';
import {
  buildPeriods,
  cashflowByPeriod,
  categoryMatrix,
  formatMoney,
  formatRate,
  formatSignedMoney,
  rateTone,
  savingsRate,
  sumOf,
  type CategoryMatrix,
  type FinanceScope,
  type FlowType,
} from './finance.utils';

interface InsightsTabProps {
  scope: FinanceScope;
}

type DisplayMode = 'compact' | 'expanded';

const InsightsTab: React.FC<InsightsTabProps> = ({ scope }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { transactions, initialBalance, balanceStartDate, categories, incomeCategories } = useFinanceStore();
  const [mode, setMode] = useState<DisplayMode>('compact');

  const periods = useMemo(() => buildPeriods(scope, transactions), [scope, transactions]);
  const cashflow = useMemo(
    () => cashflowByPeriod(transactions, periods, scope, { initialBalance, balanceStartDate }),
    [transactions, periods, scope, initialBalance, balanceStartDate],
  );
  const incomeMatrix = useMemo(
    () => categoryMatrix(transactions, periods, scope, 'income', incomeCategories.map((c) => c.name)),
    [transactions, periods, scope, incomeCategories],
  );
  const expenseMatrix = useMemo(
    () => categoryMatrix(transactions, periods, scope, 'expense', categories.map((c) => c.name)),
    [transactions, periods, scope, categories],
  );

  const income = sumOf(cashflow.map((row) => row.income));
  const expense = sumOf(cashflow.map((row) => row.expense));
  const net = income - expense;
  const rate = savingsRate(income, net);
  const finalBalance = cashflow.length > 0 ? cashflow[cashflow.length - 1].balance : initialBalance;
  const hasData = income > 0 || expense > 0;

  const kpis: FinanceKpi[] = [
    {
      key: 'income',
      label: t('finance.kpi.totalIncome'),
      value: formatMoney(income),
      sub: `${t('finance.kpi.monthlyAverage')}: ${formatMoney(incomeMatrix.monthlyAverage)}`,
      tone: 'good',
    },
    {
      key: 'expense',
      label: t('finance.kpi.totalExpenses'),
      value: formatMoney(expense),
      sub: `${t('finance.kpi.monthlyAverage')}: ${formatMoney(expenseMatrix.monthlyAverage)}`,
      tone: 'bad',
    },
    {
      key: 'net',
      label: t('finance.kpi.netSavings'),
      value: formatSignedMoney(net),
      sub: `${t('finance.kpi.finalBalance')}: ${formatMoney(finalBalance)}`,
      tone: net >= 0 ? 'good' : 'bad',
    },
    {
      key: 'rate',
      label: t('finance.kpi.savingsRate'),
      value: formatRate(rate),
      sub: rate === null ? t('finance.kpi.noIncome') : t('finance.kpi.rateTarget'),
      tone: rateTone(rate),
    },
  ];

  const chartLabels = cashflow.map((row) => row.label);

  const rateChip = (value: number | null) => {
    const tone = rateTone(value);
    const color = tone === 'good' ? 'success' : tone === 'warn' ? 'warning' : tone === 'bad' ? 'error' : 'default';
    return <Chip size="small" color={color} label={formatRate(value)} variant="outlined" sx={monoSx} />;
  };

  const numberCell = { ...monoSx, textAlign: 'right' as const };

  const monthlyBudgetByCategory = useMemo(
    () => new Map(categories.map((c) => [c.name, c.monthlyBudget ?? null])),
    [categories],
  );
  const elapsedMonths = useMemo(
    () => elapsedMonthsInScope(scope, scope === 'all' ? periods.map((p) => Number(p.key)) : [scope], dayjs()),
    [scope, periods],
  );

  const budgetChipColor: Record<BudgetTone, 'success' | 'warning' | 'error' | 'default'> = {
    good: 'success',
    warn: 'warning',
    bad: 'error',
    none: 'default',
  };

  const renderBudgetCell = (name: string, spent: number) => {
    const budget = periodBudget(monthlyBudgetByCategory.get(name), elapsedMonths);
    if (budget === null) {
      return <TableCell align="right" sx={numberCell}>—</TableCell>;
    }
    const tone = budgetTone(spent, budget);
    const pct = Math.round((spent / budget) * 100);
    return (
      <TableCell align="right" sx={numberCell}>
        {`${formatCurrency(spent, 0)} / ${formatCurrency(budget, 0)}`}
        <Chip
          size="small"
          color={budgetChipColor[tone]}
          label={`${pct}%`}
          variant="outlined"
          sx={{ ml: 1, fontFamily: (theme) => theme.colors.mono }}
        />
      </TableCell>
    );
  };

  const renderMatrix = (title: string, type: FlowType, matrix: CategoryMatrix) => (
    <FinanceSection title={title}>
      {matrix.rows.length === 0 ? (
        <FinanceEmpty />
      ) : (
        <TableContainer>
          <Table size="small" sx={{ '& th, & td': { whiteSpace: 'nowrap' } }}>
            <TableHead>
              <TableRow sx={{ background: 'rgba(255,255,255,0.05)' }}>
                <TableCell sx={{ fontWeight: 700 }}>{t('finance.insights.columns.category')}</TableCell>
                {periods.map((period) => (
                  <TableCell key={period.key} align="right" sx={{ fontWeight: 700 }}>
                    {period.label}
                  </TableCell>
                ))}
                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {t('finance.insights.columns.monthlyAverage')}
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {t('finance.insights.columns.total')}
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {t('finance.insights.columns.share')}
                </TableCell>
                {type === 'expense' && (
                  <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {t('finance.insights.columns.budgetSpent')}
                  </TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {matrix.rows.map((row) => (
                <TableRow key={`${type}-${row.name}`} sx={{ '&:hover': { background: 'rgba(255,255,255,0.02)' } }}>
                  <TableCell sx={{ fontWeight: 600 }}>{row.name}</TableCell>
                  {row.values.map((value, index) => (
                    <TableCell key={periods[index].key} sx={{ ...numberCell, opacity: value > 0 ? 1 : 0.3 }}>
                      {formatMoney(value)}
                    </TableCell>
                  ))}
                  <TableCell sx={{ ...numberCell, color: 'primary.light' }}>{formatMoney(row.monthlyAverage)}</TableCell>
                  <TableCell sx={{ ...numberCell, color: 'primary.light' }}>{formatMoney(row.total)}</TableCell>
                  <TableCell sx={{ ...numberCell, color: 'primary.light' }}>{formatRate(row.share)}</TableCell>
                  {type === 'expense' && renderBudgetCell(row.name, row.total)}
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>{t('finance.insights.total')}</TableCell>
                {matrix.totals.map((value, index) => (
                  <TableCell key={periods[index].key} sx={{ ...numberCell, fontWeight: 700 }}>
                    {formatMoney(value)}
                  </TableCell>
                ))}
                <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(matrix.monthlyAverage)}</TableCell>
                <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(matrix.total)}</TableCell>
                <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{matrix.total > 0 ? '100.0%' : '—'}</TableCell>
                {type === 'expense' && <TableCell />}
              </TableRow>
            </TableFooter>
          </Table>
        </TableContainer>
      )}
    </FinanceSection>
  );

  const pieData = (matrix: CategoryMatrix) =>
    matrix.rows.map((row) => ({
      category: row.name,
      total: row.total,
      percentage: row.share ?? 0,
      subcategories: [],
    }));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <ToggleButtonGroup
          size="small"
          exclusive
          value={mode}
          onChange={(_, value: DisplayMode | null) => value && setMode(value)}
        >
          <ToggleButton value="compact" sx={{ textTransform: 'none', px: 2 }}>
            {t('finance.insights.compact')}
          </ToggleButton>
          <ToggleButton value="expanded" sx={{ textTransform: 'none', px: 2 }}>
            {t('finance.insights.expanded')}
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <FinanceKpiCards items={kpis} />

      {mode === 'expanded' && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <FinanceSection title={t('finance.insights.cashflowTitle')}>
              {hasData ? (
                <Box sx={{ height: 360, '& svg': { overflow: 'visible !important' } }}>
                  <ChartsDataProvider
                    height={360}
                    series={[
                      {
                        id: 'income',
                        type: 'bar' as const,
                        data: cashflow.map((row) => row.income),
                        label: t('finance.kpi.totalIncome'),
                        color: theme.chart.income,
                      },
                      {
                        id: 'expense',
                        type: 'bar' as const,
                        data: cashflow.map((row) => row.expense),
                        label: t('finance.kpi.totalExpenses'),
                        color: theme.chart.expense,
                      },
                      {
                        id: 'net',
                        type: 'line' as const,
                        data: cashflow.map((row) => row.net),
                        label: t('finance.kpi.netSavings'),
                        color: theme.palette.warning.main,
                        showMark: true,
                      },
                    ]}
                    xAxis={[{ scaleType: 'band', data: chartLabels, disableLine: true, disableTicks: true }]}
                    yAxis={[{ disableLine: true, disableTicks: true, valueFormatter: (value: number) => formatMoney(value) }]}
                    margin={{ top: 10, right: 16, bottom: 30, left: 56 }}
                  >
                    <ChartsWrapper>
                      <ChartsLegend />
                      <ChartsSurface>
                        <ChartsGrid vertical={false} horizontal />
                        <BarPlot />
                        <LinePlot />
                        <ChartsReferenceLine y={0} />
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
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }}>
            <CategoryPieChart data={pieData(incomeMatrix)} title={t('finance.insights.incomeDistribution')} />
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }}>
            <CategoryPieChart data={pieData(expenseMatrix)} title={t('finance.insights.expenseDistribution')} />
          </Grid>
        </Grid>
      )}

      <FinanceSection title={t('finance.insights.summaryTitle')}>
        {hasData ? (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ background: 'rgba(255,255,255,0.05)' }}>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.insights.columns.month')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: 'success.main' }}>{t('finance.kpi.totalIncome')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: 'error.main' }}>{t('finance.kpi.totalExpenses')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>{t('finance.kpi.netSavings')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>{t('finance.kpi.savingsRate')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>{t('finance.insights.columns.balance')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cashflow.map((row) => (
                  <TableRow key={row.key} sx={{ '&:hover': { background: 'rgba(255,255,255,0.02)' } }}>
                    <TableCell sx={{ fontWeight: 600 }}>{row.label}</TableCell>
                    <TableCell sx={numberCell}>{formatMoney(row.income)}</TableCell>
                    <TableCell sx={numberCell}>{formatMoney(row.expense)}</TableCell>
                    <TableCell sx={{ ...numberCell, color: row.net >= 0 ? 'success.main' : 'error.main' }}>
                      {formatSignedMoney(row.net)}
                    </TableCell>
                    <TableCell align="right">{rateChip(row.rate)}</TableCell>
                    <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(row.balance)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>{t('finance.insights.total')}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(income)}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(expense)}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatSignedMoney(net)}</TableCell>
                  <TableCell align="right">{rateChip(rate)}</TableCell>
                  <TableCell sx={{ ...numberCell, fontWeight: 700 }}>{formatMoney(finalBalance)}</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        ) : (
          <FinanceEmpty />
        )}
      </FinanceSection>

      {renderMatrix(t('finance.insights.incomeMatrixTitle'), 'income', incomeMatrix)}
      {renderMatrix(t('finance.insights.expenseMatrixTitle'), 'expense', expenseMatrix)}
    </Box>
  );
};

export default InsightsTab;
