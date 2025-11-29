import {Component} from 'react'
import {v4} from 'uuid'

import './index.css'

import CommentItem from '../CommentItem'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

// Write your code here
class Comments extends Component {
  state = {inputValue: '', commentValue: '', commentList: []}

  deleteComment = id => {
    const {commentList} = this.state

    this.setState({commentList: commentList.filter(e => e.id !== id)})
  }

  isToggle = id => {
    this.setState(e => ({
      commentList: e.commentList.map(ee => {
        if (id === ee.id) {
          return {...ee, isLiked: !ee.isLiked}
        }
        return ee
      }),
    }))
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {inputValue, commentValue} = this.state
    const backGroundColor = `initial-con ${
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]
    }`

    const newComment = {
      id: v4(),
      name: inputValue,
      comment: commentValue,
      date: new Date(),
      isLiked: false,
      initialClassName: backGroundColor,
    }

    this.setState(e => ({
      commentList: [...e.commentList, newComment],
      inputValue: '',
      commentValue: '',
    }))
  }

  renderList = () => {
    const {commentList} = this.state

    return commentList.map(e => (
      <CommentItem
        deleteComment={this.deleteComment}
        commentDetails={e}
        isToggle={this.isToggle}
        key={e.id}
      />
    ))
  }

  onChangeInputValue = event => {
    this.setState({inputValue: event.target.value})
  }

  onChangeValue = event => {
    this.setState({commentValue: event.target.value})
  }

  render() {
    const {inputValue, commentValue, commentList} = this.state
    return (
      <div className="con">
        <div className="con1">
          <h1 className="head">Comments</h1>
          <div className="con2">
            <form className="form" onSubmit={this.onSubmitForm}>
              <p className="para"> Say something about 4.0 Technologies</p>
              <input
                type="text"
                onChange={this.onChangeInputValue}
                value={inputValue}
                className="input"
                placeholder="Your Name"
              />
              <textarea
                rows="6"
                className="area"
                value={commentValue}
                onChange={this.onChangeValue}
                placeholder="Your Comment"
              />
              <button type="submit" className="but">
                Add Comment
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="image"
            />
          </div>
          <hr className="hr" />
          <p className="para1">
            <span className="num">{commentList.length}</span> Comments
          </p>
          <ul className="ulCon">{this.renderList()}</ul>
        </div>
      </div>
    )
  }
}

export default Comments
