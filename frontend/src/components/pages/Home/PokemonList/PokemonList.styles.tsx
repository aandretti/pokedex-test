import styled from "styled-components";

const ListContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.grayscale.white};
  box-shadow: ${({ theme }) => theme.elevation.innerShadow};
  border-radius: 8px;
  flex: 1;
  padding: 24px 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-start;
  align-content: flex-start;
  overflow-y: auto;
`;

const CardContainer = styled.div`
  box-shadow: ${({ theme }) => theme.elevation.dropShadow["2dp"]};
  border-radius: 8px;
  position: relative;
  height: 108px;
  flex: 0 0 calc((100% - 16px) / 3);

  img {
    width: calc(100% - 32px);
    height: 72px;
    object-fit: contain;
    margin: 16px;
    position: relative;
    z-index: 10;
  }
`;

const CardName = styled.div`
  ${({ theme }) => theme.typography.body.body3};
  background-color: ${({ theme }) => theme.colors.grayscale.background};
  padding: 24px 8px 4px;
  border-radius: 7px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  width: 100%;
  bottom: 0;
`;

const CardNameText = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: calc(100% - 16px);
  display: inline-block;
  min-width: 0;
`;

const CardNumber = styled.div`
  ${({ theme }) => theme.typography.body.caption};
  color: ${({ theme }) => theme.colors.grayscale.medium};
  padding: 4px 8px 0;
  text-align: right;
  position: absolute;
  top: 0;
  right: 0;
`;

const LoadingSentinel = styled.div`
  ${({ theme }) => theme.typography.body.body3};
  color: ${({ theme }) => theme.colors.grayscale.medium};
  width: 100%;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 0 0 100%;
`;

export {
  ListContainer,
  CardContainer,
  CardName,
  CardNameText,
  CardNumber,
  LoadingSentinel,
};
