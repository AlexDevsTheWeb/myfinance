import { Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFinanceStore } from '../../store/useFinanceStore';
import { parseBudgetInput } from './budget.utils';

const OverallBudgetCard: React.FC = () => {
  const { t } = useTranslation();
  const overallMonthlyBudget = useFinanceStore((state) => state.overallMonthlyBudget);
  const setOverallMonthlyBudget = useFinanceStore((state) => state.setOverallMonthlyBudget);
  const [draft, setDraft] = useState<string | null>(null);

  const value = draft ?? (overallMonthlyBudget ? String(overallMonthlyBudget) : '');

  const save = (amount: number | null) => {
    setOverallMonthlyBudget(amount);
    setDraft(null);
  };

  return (
    <Card sx={{ mb: 3, border: '1px solid', borderColor: 'colors.border' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ minWidth: 220 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            {t('settings.overallBudget.title')}
          </Typography>
          <Typography variant="caption" sx={{ color: 'colors.subtle' }}>
            {t('settings.overallBudget.help')}
          </Typography>
          <Typography variant="caption" sx={{ display: 'block', color: 'colors.subtle' }}>
            {t('settings.overallBudget.perCategoryHint')}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TextField
            size="small"
            type="number"
            label={t('settings.category.monthlyBudget')}
            value={value}
            onChange={(e) => setDraft(e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.01', inputMode: 'decimal' } }}
            sx={{ width: 180 }}
          />
          <Button variant="contained" onClick={() => save(parseBudgetInput(value))}>
            {t('common.save')}
          </Button>
          <Button color="inherit" onClick={() => save(null)} disabled={!overallMonthlyBudget && draft === null}>
            {t('settings.category.resetBudget')}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default OverallBudgetCard;
