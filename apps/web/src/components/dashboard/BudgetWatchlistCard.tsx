import { Box, Button, LinearProgress, Paper, Typography } from '@mui/material';
import dayjs from 'dayjs';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { categoryColor } from '../settings/categoryColor';
import { monoSx } from '../finance/finance.styles';
import {
  budgetRatio,
  budgetTone,
  isActiveBudget,
  monthPacing,
  pacingState,
  spentByCategory,
  totalSpent,
  type BudgetTone,
} from '../budget/budget.utils';
import { useFinanceStore } from '../../store/useFinanceStore';
import { formatCurrency } from '../../utils/format.utils';

interface WatchRow {
  key: string;
  name: string;
  color: string;
  spent: number;
  budget: number;
}

const TONE_TO_BAR: Record<BudgetTone, 'success' | 'warning' | 'error' | 'primary'> = {
  good: 'success',
  warn: 'warning',
  bad: 'error',
  none: 'primary',
};

const TONE_TO_TEXT: Record<BudgetTone, string> = {
  good: 'success.main',
  warn: 'warning.main',
  bad: 'error.main',
  none: 'text.secondary',
};

const BudgetWatchlistCard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { categories, transactions, overallMonthlyBudget } = useFinanceStore();

  const pacing = monthPacing(dayjs());

  const rows = useMemo<WatchRow[]>(() => {
    const spent = spentByCategory(transactions, pacing.start, pacing.end);
    return categories
      .filter((c) => isActiveBudget(c.monthlyBudget))
      .map((c) => ({
        key: c.name,
        name: c.name,
        color: categoryColor(c.name),
        spent: spent.get(c.name) ?? 0,
        budget: c.monthlyBudget as number,
      }));
  }, [categories, transactions, pacing.start, pacing.end]);

  const overall = useMemo(() => {
    if (!isActiveBudget(overallMonthlyBudget)) return null;
    return {
      spent: totalSpent(transactions, pacing.start, pacing.end),
      budget: overallMonthlyBudget,
    };
  }, [overallMonthlyBudget, transactions, pacing.start, pacing.end]);

  const hasAnyBudget = rows.length > 0 || overall !== null;

  const renderRow = (key: string, name: string, color: string | null, spent: number, budget: number) => {
    const tone = budgetTone(spent, budget);
    const ratio = budgetRatio(spent, budget) ?? 0;
    const spentPct = ratio * 100;
    const ahead = pacingState(spentPct, pacing.elapsedPct) === 'ahead';
    const pacingLabel = ahead ? t('dashboard.budgetWatchlist.pacingAhead') : t('dashboard.budgetWatchlist.pacingOnTrack');

    return (
      <Box key={key} sx={{ py: 1.25, borderTop: '1px solid', borderColor: 'colors.border', '&:first-of-type': { borderTop: 'none' } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 0.75, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
            {color && <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, flexShrink: 0 }} />}
            <Typography noWrap sx={{ fontWeight: 700, fontSize: '0.875rem' }}>{name}</Typography>
          </Box>
          <Typography sx={{ ...monoSx, fontSize: '0.8125rem', color: TONE_TO_TEXT[tone], fontWeight: 700 }}>
            {`${formatCurrency(spent, 0)} / ${formatCurrency(budget, 0)}`}
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={Math.min(spentPct, 100)}
          color={TONE_TO_BAR[tone]}
          sx={{ height: 6, borderRadius: 3, bgcolor: 'colors.surfaceNested' }}
          aria-label={name}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, mt: 0.75, flexWrap: 'wrap' }}>
          <Typography sx={{ ...monoSx, fontSize: '0.6875rem', color: 'colors.subtle' }}>
            {t('dashboard.budgetWatchlist.pacingLabel', {
              day: pacing.day,
              days: pacing.daysInMonth,
              pct: Math.round(spentPct),
            })}
          </Typography>
          <Typography sx={{ fontSize: '0.6875rem', color: ahead ? 'warning.main' : 'success.main', fontWeight: 600 }}>
            {pacingLabel}
          </Typography>
        </Box>
      </Box>
    );
  };

  return (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'common.white', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {t('dashboard.budgetWatchlist.title')}
      </Typography>

      {!hasAnyBudget ? (
        <Box sx={{ py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="body2" sx={{ color: 'colors.subtle' }}>
            {t('dashboard.budgetWatchlist.emptyText')}
          </Typography>
          <Button size="small" variant="outlined" onClick={() => navigate('/config?section=expenses')} sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}>
            {t('dashboard.budgetWatchlist.emptyCta')}
          </Button>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {overall && renderRow('overall', t('dashboard.budgetWatchlist.overall'), null, overall.spent, overall.budget)}
          {rows.map((row) => renderRow(row.key, row.name, row.color, row.spent, row.budget))}
        </Box>
      )}
    </Paper>
  );
};

export default BudgetWatchlistCard;
