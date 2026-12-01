import { Box, Tab, Tabs } from '@mui/material';
import dayjs from 'dayjs';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import InsightsTab from '../components/finance/InsightsTab';
import SalaryTab from '../components/finance/SalaryTab';
import { FinanceYearPills } from '../components/finance/FinanceShared';
import { availableFinanceYears, type FinanceScope } from '../components/finance/finance.utils';
import { useFinanceStore } from '../store/useFinanceStore';

const FinancePage: React.FC = () => {
  const [tab, setTab] = useState(0);
  const [scope, setScope] = useState<FinanceScope>(() => dayjs().year());
  const { t } = useTranslation();
  const { transactions } = useFinanceStore();

  const years = useMemo(() => availableFinanceYears(transactions, dayjs().year()), [transactions]);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} textColor="inherit" indicatorColor="primary">
          <Tab label={t('salary.title')} />
          <Tab label={t('insights.title')} />
        </Tabs>
        <FinanceYearPills years={years} scope={scope} onChange={setScope} />
      </Box>
      {tab === 0 && <SalaryTab scope={scope} />}
      {tab === 1 && <InsightsTab scope={scope} />}
    </Box>
  );
};

export default FinancePage;
