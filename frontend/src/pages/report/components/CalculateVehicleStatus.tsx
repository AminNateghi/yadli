import { useTranslation } from '@components/language-switcher/useTranslation';
import { ReportSummaryDto } from '@shared/dist';
import { Tag } from 'antd';
import React, { useMemo } from 'react';

export enum CarExpenseLevel {
  Economic = 1, // بسیار به‌صرفه (زیر ۲٪)
  LowExpense = 2, // کم‌خرج (بین ۲٪ تا ۵٪)
  Average = 3, // متوسط (بین ۵٪ تا ۱۰٪)
  HighExpense = 4, // پرخرج (بین ۱۰٪ تا ۲۰٪)
  MoneyPit = 5, // زیان‌ده (بالای ۲۰٪)
}

export const calculateCarStatus = (
  purchasePrice: number,
  totalExpenses: number,
  purchaseDate: Date
): CarExpenseLevel => {
  const now = new Date();

  // محاسبه تفاوت زمانی به میلی‌ثانیه
  const diffTime = Math.abs(now.getTime() - purchaseDate.getTime());

  // تبدیل میلی‌ثانیه به سال (هر سال حدود ۳۱۵۵۷۶۰۰۰۰۰ میلی‌ثانیه است)
  // ما از Math.max(..., 0.1) استفاده می‌کنیم تا اگر ماشین تازه خریداری شده، تقسیم بر صفر نشود
  const yearsOwned = Math.max(diffTime / (1000 * 60 * 60 * 24 * 365.25), 0.1);

  // محاسبه میانگین هزینه در هر سال
  const annualExpense = totalExpenses / yearsOwned;

  // محاسبه درصد هزینه نسبت به قیمت خودرو
  const ratio = (annualExpense / purchasePrice) * 100;

  // شرط‌ها بر اساس درصد
  if (ratio < 10) return CarExpenseLevel.Economic;
  if (ratio < 15) return CarExpenseLevel.LowExpense;
  if (ratio < 20) return CarExpenseLevel.Average;
  if (ratio < 50) return CarExpenseLevel.HighExpense;

  return CarExpenseLevel.MoneyPit;
};

interface Props {
  data: ReportSummaryDto;
}

export const CarStatusCard: React.FC<Props> = ({ data }) => {
  const { t } = useTranslation();

  const status = useMemo(() => {
    return calculateCarStatus(
      data?.expense?.buy?.totalAmount!,
      data?.cost?.totalCost!,
      new Date(data?.expense?.buy?.date!)
    );
  }, [data]);

  const EXPENSE_CONFIG: Record<CarExpenseLevel, { label: string; bg: string; text: string }> = {
    [CarExpenseLevel.Economic]: { label: t('vehicleExpenseLevel.Economic'), bg: '#D1FAE5', text: '#059669' },
    [CarExpenseLevel.LowExpense]: { label: t('vehicleExpenseLevel.LowExpense'), bg: '#CCFBF1', text: '#0F766E' },
    [CarExpenseLevel.Average]: { label: t('vehicleExpenseLevel.Average'), bg: '#DBEAFE', text: '#1D4ED8' },
    [CarExpenseLevel.HighExpense]: { label: t('vehicleExpenseLevel.HighExpense'), bg: '#FEF3C7', text: '#B45309' },
    [CarExpenseLevel.MoneyPit]: { label: t('vehicleExpenseLevel.MoneyPit'), bg: '#FEE2E2', text: '#B91C1C' },
  };

  const config = EXPENSE_CONFIG[status];

  return (
    <Tag
      color={config.bg}
      style={{ color: config.text, fontWeight: 'bold' }}
    >
      {config.label}
    </Tag>
  );
};
