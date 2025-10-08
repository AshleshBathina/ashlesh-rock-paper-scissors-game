import styled from 'styled-components'

export const PageContainer = styled.div`
  background-color: #223a5f;
  min-height: 100vh;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding-top: 50px;
  padding-bottom: 50px;
  padding-right: 5px;
  padding-left: 5px @media (max-width: 767px) {
    padding-top: 10px;
    padding-bottom: 10px;
    padding-right: 10px;
    padding-left: 10px;
  }
`

export const ContentContainer = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
  @media (max-width: 767px) {
    width: 95%;
    justify-content: flex-start;
  }
`

export const HeaderContainer = styled.div`
  padding-right: 30px;
  padding-left: 30px;
  padding-top: 15px;
  padding-bottom: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 2px solid #ffffff;
  width: 100%;
  border-radius: 10px;
`

export const HeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  width: 200px;
`

export const HeaderHeading = styled.h1`
  font-family: 'Bree Serif';
  font-size: 22px;
  color: #ffffff;
  margin: 0px;
  margin-top: 3px;
  margin-bottom: 3px;
  font-weight: 500;
`

export const HeaderScoreCard = styled.div`
  background-color: #ffffff;
  border-radius: 10px;
  width: 150px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
`

export const ScoreHeading = styled.p`
  color: #223a5f;
  font-weight: 500;
  font-size: 22px;
  font-family: 'Bree Serif';
  margin: 0px;
`

export const Score = styled.p`
  color: #223a5f;
  font-size: 50px;
  font-family: Roboto;
  margin: 0px;
`

export const GameEntitiesContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 60%;

  flex-wrap: wrap;
  @media (max-width: 767px) {
    width: 100%;
  }
`

export const BodyContainer = styled.div`
  display: flex;
  height: 100%;
  width: 100%;
  align-items: center;
  justify-content: center;
  margin-top: 150px;
`

export const PopupContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
`

export const Button = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  font-size: 15px;
  padding: 10px;
  cursor: pointer;
  outline: none;
  border-radius: 5px;
  font-family: 'Bree Serif';
  width: 80px;
`

export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
  width: 40px;
  height: 40px;
`
export const RulesImage = styled.img`
  width: 100%;
`

export const Result = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 70%;
  align-items: center;
`

export const PlayerRole = styled.h1`
  font-size: 23px;
  font-weight: 500;
  color: #ffffff;
`

export const PlayerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const TopSubContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`

export const SubContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ResultHeading = styled.p`
  font-size: 28px;
  font-weight: 500;
  color: #ffffff;
`

export const PlayAgainButton = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  font-size: 15px;
  padding: 10px;
  cursor: pointer;
  outline: none;
  border-radius: 5px;
  font-family: 'Roboto';
  width: 120px;
  font-weight: 500;
`
