import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { parseBudgetInput } from './budget.utils';

interface CategoryBudgetDialogProps {
  open: boolean;
  title: string;
  currentBudget: number | null | undefined;
  onClose: () => void;
  onSave: (amount: number | null) => void;
}

const CategoryBudgetDialog: React.FC<CategoryBudgetDialogProps> = ({ open, title, currentBudget, onClose, onSave }) => {
  const { t } = useTranslation();
  const [draft, setDraft] = useState<string | null>(null);
  const value = draft ?? (currentBudget ? String(currentBudget) : '');

  const finish = (amount: number | null) => {
    onSave(amount);
    setDraft(null);
  };

  const cancel = () => {
    onClose();
    setDraft(null);
  };

  return (
    <Dialog open={open} onClose={cancel} fullWidth maxWidth="xs">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          fullWidth
          margin="dense"
          type="number"
          label={t('settings.category.monthlyBudget')}
          value={value}
          onChange={(e) => setDraft(e.target.value)}
          slotProps={{ htmlInput: { min: 0, step: '0.01', inputMode: 'decimal' } }}
          helperText={t('settings.category.budgetHelp')}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => finish(null)} color="inherit">
          {t('settings.category.resetBudget')}
        </Button>
        <Button onClick={cancel}>{t('common.cancel')}</Button>
        <Button variant="contained" onClick={() => finish(parseBudgetInput(value))}>
          {t('common.save')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CategoryBudgetDialog;
