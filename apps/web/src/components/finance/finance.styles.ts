import type { Theme } from '@mui/material/styles';

export const monoSx = {
  fontFamily: (theme: Theme) => theme.colors.mono,
  fontVariantNumeric: 'tabular-nums',
};
