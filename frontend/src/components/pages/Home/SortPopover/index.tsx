import React from "react";
import * as Popover from "@radix-ui/react-popover";

import {
  RadioIcon,
  TagIcon,
  TextIcon,
  RadioCheckedIcon,
} from "../../../../assets/icons";
import { theme } from "../../../../theme";
import {
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverLabel,
  PopoverOptions,
  SortOption,
} from "./SortPopover.styles";

interface SortPopoverProps {
  sortBy: "number" | "name";
  onSortChange: (sortBy: "number" | "name") => void;
}

const SortPopover: React.FC<SortPopoverProps> = ({ sortBy, onSortChange }) => {
  return (
    <Popover.Root>
      <PopoverTrigger>
        {sortBy === "number" ? (
          <TagIcon fill={theme.colors.primary.main} width={16} height={16} />
        ) : (
          <TextIcon fill={theme.colors.primary.main} width={16} height={16} />
        )}
      </PopoverTrigger>
      <Popover.Portal>
        <PopoverContent side="top" align="end" sideOffset={8}>
          <PopoverArrow />
          <PopoverLabel>Sort by:</PopoverLabel>
          <PopoverOptions>
            {[
              { value: "number", label: "Number" },
              { value: "name", label: "Name" },
            ].map((option) => (
              <SortOption
                key={option.value}
                onClick={() => onSortChange(option.value as "number" | "name")}
              >
                {sortBy === option.value ? <RadioCheckedIcon /> : <RadioIcon />}
                <label>{option.label}</label>
              </SortOption>
            ))}
          </PopoverOptions>
        </PopoverContent>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default SortPopover;
