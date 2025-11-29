// Write your code here
import {formatDistanceToNow} from 'date-fns'

import './index.css'

const CommentItem = props => {
  const {commentDetails, isToggle, deleteComment} = props
  const {id, name, comment, date, initialClassName, isLiked} = commentDetails

  const likedButton = isLiked ? 'button active' : 'button'

  const initial = name ? name[0].toUpperCase() : ''
  const newDate = formatDistanceToNow(date)

  const onClickValue = () => {
    isToggle(id)
  }

  const onDeleteValue = () => {
    deleteComment(id)
  }

  const likedImage = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  return (
    <li className="liCon">
      <div className="kon">
        <div className={initialClassName}>
          <p className="pp">{initial}</p>
        </div>
        <div>
          <div className="kon2">
            <p className="pa">{name}</p>
            <p className="pa1">{newDate} ago</p>
          </div>
          <p className="pa11">{comment}</p>
        </div>
      </div>
      <div className="konn">
        <div className="konn1">
          <img src={likedImage} alt="like" className="likeImage" />
          <button type="button" onClick={onClickValue} className={likedButton}>
            Like
          </button>
        </div>
        <button
          data-testid="delete"
          type="button"
          onClick={onDeleteValue}
          className="button"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="ii"
          />
        </button>
      </div>
      <hr className="hr-line" />
    </li>
  )
}

export default CommentItem
