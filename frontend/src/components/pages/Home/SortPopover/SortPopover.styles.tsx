import styled from "styled-components";
import * as Popover from "@radix-ui/react-popover";

const PopoverTrigger = styled(Popover.Trigger)`
  all: unset;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: transparent;
  transition: background 0.2s;
`;

const PopoverContent = styled(Popover.Content)`
  background: ${({ theme }) => theme.colors.primary.main};
  box-shadow: ${({ theme }) => theme.elevation.dropShadow["6dp"]};
  border-radius: 12px;
  z-index: 1000;
  padding: 0 4px 4px;
`;

const PopoverArrow = styled(Popover.Arrow)`
  opacity: 0;
`;

const PopoverLabel = styled.div`
  ${({ theme }) => theme.typography.header.subtitle2};
  color: ${({ theme }) => theme.colors.grayscale.white};
  padding: 16px 20px;
`;

const PopoverOptions = styled.div`
  ${({ theme }) => theme.typography.body.body3};
  background-color: ${({ theme }) => theme.colors.grayscale.white};
  box-shadow: ${({ theme }) => theme.elevation.innerShadow};
  border-radius: 8px;
  padding: 16px 20px;
  gap: 16px;
  display: flex;
  flex-direction: column;
`;

const SortOption = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export {
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverLabel,
  PopoverOptions,
  SortOption,
};
