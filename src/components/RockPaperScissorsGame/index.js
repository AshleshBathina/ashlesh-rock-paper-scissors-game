import {Component} from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import {
  PageContainer,
  ContentContainer,
  HeaderContainer,
  HeaderContent,
  HeaderHeading,
  HeaderScoreCard,
  ScoreHeading,
  Score,
  BodyContainer,
  GameEntitiesContainer,
  PopupContainer,
  Button,
  CloseButton,
  RulesImage,
  Result,
  PlayerRole,
  PlayerContainer,
  TopSubContainer,
  SubContainer,
  ResultHeading,
  PlayAgainButton,
} from './styledComponents'

import GameEntity from '../GameEntity'

class RockPaperScissorsGame extends Component {
  state = {
    score: 0,
    playerChoosen:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
    opposChoosen:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
    showResult: false,
    result: '',
  }

  onPlayAgain = () => {
    this.setState({
      showResult: false,
    })
  }

  onClickEntity = id => {
    const {choicesList} = this.props
    const {score} = this.state

    const randomIndex = Math.floor(Math.random() * 3)
    const opposChoiceInfo = choicesList[randomIndex]

    const opposChoosen = opposChoiceInfo.imageUrl

    const playerChoiceInfo = choicesList.find(obj => obj.id === id)

    const playerChoosen = playerChoiceInfo.imageUrl

    let result
    let currentScore = score

    if (playerChoiceInfo.id === opposChoiceInfo.id) {
      result = 'IT IS DRAW'
    } else if (
      playerChoiceInfo.id === 'PAPER' &&
      opposChoiceInfo.id === 'ROCK'
    ) {
      result = 'YOU WON'
      currentScore += 1
    } else if (
      playerChoiceInfo.id === 'SCISSORS' &&
      opposChoiceInfo.id === 'PAPER'
    ) {
      result = 'YOU WON'
      currentScore += 1
    } else if (
      playerChoiceInfo.id === 'ROCK' &&
      opposChoiceInfo.id === 'SCISSORS'
    ) {
      result = 'YOU WON'
      currentScore += 1
    } else {
      result = 'YOU LOSE'
      currentScore -= 1
    }

    this.setState({
      score: currentScore,
      result,
      showResult: true,
      opposChoosen,
      playerChoosen,
    })
  }

  render() {
    const {score, showResult, playerChoosen, opposChoosen, result} = this.state
    const {choicesList} = this.props

    return (
      <PageContainer>
        <ContentContainer>
          <HeaderContainer>
            <HeaderContent>
              <HeaderHeading>ROCK PAPER SCISSORS</HeaderHeading>
            </HeaderContent>
            <HeaderScoreCard>
              <ScoreHeading>Score</ScoreHeading>
              <Score>{score}</Score>
            </HeaderScoreCard>
          </HeaderContainer>

          <BodyContainer>
            {showResult ? (
              <Result>
                <TopSubContainer>
                  <PlayerContainer>
                    <PlayerRole>YOU</PlayerRole>
                    <GameEntity
                      altText="your choice"
                      imageUrl={playerChoosen}
                    />
                  </PlayerContainer>
                  <PlayerContainer>
                    <PlayerRole>OPPONENT</PlayerRole>
                    <GameEntity
                      altText="opponent choice"
                      imageUrl={opposChoosen}
                    />
                  </PlayerContainer>
                </TopSubContainer>
                <SubContainer>
                  <ResultHeading>{result}</ResultHeading>
                  <PlayAgainButton onClick={this.onPlayAgain}>
                    PLAY AGAIN
                  </PlayAgainButton>
                </SubContainer>
              </Result>
            ) : (
              <GameEntitiesContainer>
                {choicesList.map(entity => (
                  <GameEntity
                    key={entity.id}
                    id={entity.id}
                    imageUrl={entity.imageUrl}
                    onClickEntity={this.onClickEntity}
                    altText={entity.id}
                  />
                ))}
              </GameEntitiesContainer>
            )}
          </BodyContainer>
        </ContentContainer>
        <PopupContainer>
          <Popup modal trigger={<Button>RULES</Button>}>
            {close => (
              <>
                <CloseButton onClick={() => close()}>
                  <RiCloseLine size={30} />
                </CloseButton>
                <RulesImage
                  alt="rules"
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                />
              </>
            )}
          </Popup>
        </PopupContainer>
      </PageContainer>
    )
  }
}

export default RockPaperScissorsGame
