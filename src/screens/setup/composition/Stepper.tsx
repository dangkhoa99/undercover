import React from 'react';

import { Button } from '@/components/ui/button';
import { Minus, Plus } from 'lucide-react';
import { SetupClasses } from '../common/classes';

interface IProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  max: number;
  labelClass?: string;
}

export const Stepper: React.FC<IProps> = ({ label, value, onChange, max, labelClass }) => {
  const handleDecrease = () => {
    onChange(value - 1);
  };

  const handleIncrease = () => {
    onChange(value + 1);
  };

  return (
    <div className={SetupClasses.stepper()}>
      <span className={labelClass}>{label}</span>

      <div className={SetupClasses.stepperControls()}>
        <Button
          size="icon-lg"
          variant="outline"
          aria-label={`− ${label}`}
          disabled={value <= 0}
          onClick={handleDecrease}
        >
          <Minus aria-hidden="true" />
        </Button>

        <span className={SetupClasses.stepperValue()}>{value}</span>

        <Button
          size="icon-lg"
          variant="outline"
          aria-label={`+ ${label}`}
          disabled={value >= max}
          onClick={handleIncrease}
        >
          <Plus aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
};
