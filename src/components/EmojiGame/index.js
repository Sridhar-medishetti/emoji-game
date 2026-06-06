/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojisList: [],
    topScore: 0,
    isGameInProgress: true,
  }

  resetGame = () => {
    const {clickedEmojisList, topScore} = this.state
    const currentScore = clickedEmojisList.length

    this.setState(prevState => ({
      // Update topScore only if currentScore is greater
      topScore:
        currentScore > prevState.topScore ? currentScore : prevState.topScore,
      clickedEmojisList: [], // Clear the clicked emojis
      isGameInProgress: true, // Reset the game status flag
    }))
  }

  setIsGameInProgress = currentScore => {
    this.setState({isGameInProgress: false})
  }

  clickEmoji = id => {
    const {emojisList} = this.props
    const {clickedEmojisList, topScore} = this.state
    const isEmojiPresent = clickedEmojisList.includes(id)
    const clickedEmojisLength = clickedEmojisList.length

    if (isEmojiPresent) {
      this.setIsGameInProgress()
    } else {
      if (emojisList.length - 1 === clickedEmojisLength) {
        this.setState(
          prevState => ({
            clickedEmojisList: [...prevState.clickedEmojisList, id],
          }),
          this.setIsGameInProgress,
        )
      } else {
        this.setState(prevState => ({
          clickedEmojisList: [...prevState.clickedEmojisList, id],
        }))
      }
    }
  }

  getShuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  render() {
    const {clickedEmojisList, topScore, isGameInProgress} = this.state
    const currentScore = clickedEmojisList.length
    const {emojisList} = this.props
    const shuffledEmojisList = this.getShuffledEmojisList()

    return (
      <div className="app-container">
        <NavBar
          currentScore={currentScore}
          topScore={topScore}
          isGameInProgress={isGameInProgress}
        />
        <div className="emoji-game-body">
          {isGameInProgress ? (
            <ul className="emojis-list-container">
              {shuffledEmojisList.map(eachEmoji => (
                <EmojiCard
                  key={eachEmoji.id}
                  emojiDetails={eachEmoji}
                  clickEmoji={this.clickEmoji}
                />
              ))}
            </ul>
          ) : (
            <WinOrLoseCard
              isWon={currentScore === emojisList.length}
              score={currentScore}
              maxScore={emojisList.length}
              onClickPlayAgain={this.resetGame}
            />
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
