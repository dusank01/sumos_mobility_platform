import {
  Button,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Select,
  SelectValue,
  Text,
  type Key,
} from 'react-aria-components';
import { institutions } from '../data/api';
import type { Institution, InstitutionId } from '../data/types';
import { Img, icons } from './icons';
import './institution-select.css';

interface Props {
  kind: 'home' | 'destination';
  value: InstitutionId | null;
  onChange: (id: InstitutionId) => void;
  /** Institutions shown as disabled (e.g. home institution in the destination list). */
  disabledIds?: InstitutionId[];
  autoFocus?: boolean;
}

const copy = {
  home: { label: 'Home institution', placeholder: 'Select where you study now', icon: icons.labelOut },
  destination: { label: 'Destination institution', placeholder: 'Select where you are going', icon: icons.labelInc },
};

function Logo({ institution, className }: { institution: Institution; className: string }) {
  if (!institution.logo) {
    return (
      <span className={`${className} ${className}--globe`} aria-hidden="true">
        <Img icon={icons.globeMenu} />
      </span>
    );
  }
  return (
    <span className={className} aria-hidden="true">
      <img src={institution.logo} alt="" />
    </span>
  );
}

export function InstitutionSelect({ kind, value, onChange, disabledIds = [], autoFocus }: Props) {
  const c = copy[kind];
  return (
    <Select
      className="inst-select"
      placeholder={c.placeholder}
      selectedKey={value}
      onSelectionChange={(key: Key | null) => key != null && onChange(key as InstitutionId)}
      disabledKeys={disabledIds}
      autoFocus={autoFocus}
    >
      <Label className="inst-select__label">
        <span className="inst-select__label-icon" aria-hidden="true">
          <Img icon={c.icon} />
        </span>
        {c.label}
      </Label>
      <Button className="inst-select__field">
        <SelectValue<Institution> className="inst-select__value">
          {({ selectedItem, isPlaceholder, defaultChildren }) =>
            isPlaceholder || !selectedItem ? (
              <span className="inst-select__placeholder">{defaultChildren}</span>
            ) : (
              <>
                <Logo institution={selectedItem} className="inst-select__value-logo" />
                <span className="inst-select__value-name">{selectedItem.name}</span>
              </>
            )
          }
        </SelectValue>
        <span className="inst-select__chevron" aria-hidden="true">
          <Img icon={icons.chevronDown} />
        </span>
      </Button>
      <Popover className="inst-select__popover" offset={7} crossOffset={20} placement="bottom start" shouldFlip={false}>
        <ListBox<Institution> className="inst-select__menu" items={institutions}>
          {(item) => (
            <ListBoxItem id={item.id} textValue={item.name} className="inst-option">
              {({ isSelected, isDisabled }) => (
                <>
                  <Logo institution={item} className="inst-option__logo" />
                  <span className="inst-option__text">
                    <Text slot="label" className="inst-option__name">
                      {item.name}
                    </Text>
                    <Text slot="description" className="inst-option__desc">
                      {isDisabled && kind === 'destination' ? 'Selected as home institution' : item.university}
                    </Text>
                  </span>
                  {isSelected && (
                    <span className="inst-option__check" aria-hidden="true">
                      <Img icon={icons.check} />
                    </span>
                  )}
                </>
              )}
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </Select>
  );
}
