import { Box, Button, Card, CardContent, Grid, Typography } from '@mui/material';
import type React from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { monoSx } from './finance.styles';
import type { FinanceScope, RateTone } from './finance.utils';

const TONE_COLOR: Record<RateTone, string> = {
  good: 'success.main',
  warn: 'warning.main',
  bad: 'error.main',
  neutral: 'text.primary',
};

export interface FinanceKpi {
  key: string;
  label: string;
  value: string;
  sub?: string;
  tone?: RateTone;
}

export const FinanceKpiCards: React.FC<{ items: FinanceKpi[] }> = ({ items }) => (
  <Grid container spacing={2}>
    {items.map((item) => (
      <Grid key={item.key} size={{ xs: 12, sm: 6, lg: 3 }}>
        <Card sx={{ height: '100%', border: '1px solid', borderColor: 'colors.border' }}>
          <CardContent>
            <Typography variant="caption" sx={{ color: 'colors.subtle', textTransform: 'uppercase', letterSpacing: 0.6 }}>
              {item.label}
            </Typography>
            <Typography variant="h5" sx={{ mt: 1, fontWeight: 700, color: TONE_COLOR[item.tone ?? 'neutral'], ...monoSx }}>
              {item.value}
            </Typography>
            {item.sub && (
              <Typography variant="caption" sx={{ display: 'block', mt: 0.5, color: 'colors.subtle', ...monoSx }}>
                {item.sub}
              </Typography>
            )}
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
);

export const FinanceSection: React.FC<{ title: string; action?: ReactNode; children: ReactNode }> = ({ title, action, children }) => (
  <Card sx={{ border: '1px solid', borderColor: 'colors.border' }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        {action}
      </Box>
      {children}
    </CardContent>
  </Card>
);

export const FinanceEmpty: React.FC = () => {
  const { t } = useTranslation();
  return (
    <Box sx={{ py: 6, textAlign: 'center' }}>
      <Typography variant="body2" sx={{ color: 'colors.subtle' }}>
        {t('finance.empty')}
      </Typography>
    </Box>
  );
};

interface FinanceYearPillsProps {
  years: number[];
  scope: FinanceScope;
  onChange: (scope: FinanceScope) => void;
}

export const FinanceYearPills: React.FC<FinanceYearPillsProps> = ({ years, scope, onChange }) => {
  const { t } = useTranslation();
  const options: FinanceScope[] = [...years, 'all'];
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        p: 0.5,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'colors.border',
        bgcolor: 'colors.bg',
      }}
    >
      {options.map((value) => {
        const active = scope === value;
        return (
          <Button
            key={String(value)}
            size="small"
            onClick={() => onChange(value)}
            sx={{
              minWidth: 72,
              borderRadius: 1.5,
              textTransform: 'none',
              fontFamily: (theme) => theme.colors.mono,
              color: active ? 'colors.cyan' : 'colors.subtle',
              bgcolor: active ? 'rgba(6,182,212,0.18)' : 'transparent',
              border: '1px solid',
              borderColor: active ? 'rgba(6,182,212,0.4)' : 'transparent',
              '&:hover': { bgcolor: active ? 'rgba(6,182,212,0.22)' : 'rgba(148,163,184,0.08)' },
            }}
          >
            {value === 'all' ? t('finance.years.all') : value}
          </Button>
        );
      })}
    </Box>
  );
};
