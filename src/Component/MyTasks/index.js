import './index.css'
import {Component} from 'react'
import {v4} from 'uuid'
import Tag from '../Tag'
import Tasks from '../Tasks'


const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class MyTasks extends Component {
  state = {
    task: '',
    tag: tagsList[0].optionId,
    myTasksList: [],
    activeTag: '',
  }

  onclickTagButton = id => {
    const {activeTag} = this.state
    if (id === activeTag) {
      this.setState({activeTag: ''})
    } else {
      this.setState({activeTag: id})
    }
  }

  onSubmit = event => {
    event.preventDefault()
    const {task, tag} = this.state
    const newTaskDetails = {
      id: v4(),
      task,
      tag,
    }
    this.setState(prevState => ({
      task :'',
      tag: tagsList[0].optionId,
      myTasksList: [...prevState.myTasksList, newTaskDetails],
    }))
  }

  onChangeTask = event => {
    this.setState({task: event.target.value})
  }

  renderTask = () => {
    const {task} = this.state
    return (
      <div className="inputFieldContainer">
        <label className="title" htmlFor="task">
          Task
        </label>
        <input
          className="input-field"
          onChange={this.onChangeTask}
          type="text"
          value={task}
          placeholder="Enter the task here"
          id="task"
        />
      </div>
    )
  }

  onChangeTag = event => {
    this.setState({tag: event.target.value})
  }
  renderTagsOption = () => {
    const {tag} = this.state
    return (
      <div className="inputFieldContainer">
        <label className="title" htmlFor="task">
          Tags
        </label>
        <select value={tag} onChange={this.onChangeTag}>
          {tagsList.map(each => (
            <option value={each.optionId} key={each.optionId}>
              {each.displayText}
            </option>
          ))}
        </select>
      </div>
    )
  }

  render() {
    const {myTasksList, activeTag} = this.state
    const filteredTagList = myTasksList.filter(each => each.tag === activeTag)
    const displayList = activeTag === '' ? myTasksList : filteredTagList

    return (
      <div className="app-container">
        <div className="taskcreating-con">
          <h1 className="main-heading">Create a Task!</h1>
          <form className="form-container" onSubmit={this.onSubmit}>
            {this.renderTask()}
            {this.renderTagsOption()}
            <button className="submit-button" type="submit">
              Add Task
            </button>
          </form>
        </div>

        <div className="created-tasks">
          <h1 className="heading">Tags</h1>
          <ul className="tag-buttons">
            {tagsList.map(each => (
              <Tag
                key={each.optionId}
                activeTag={activeTag}
                tagDetails={each}
                onClickTag={this.onclickTagButton}
              />
            ))}
          </ul>
          <h1 className="heading">Tasks</h1>
          {myTasksList.length === 0 ? (
            <p className="no-task">No Tasks Added Yet</p>
          ) : (
            <ul className="my-tasks">
              {displayList.map(item => (
                <Tasks key={item.id} details={item} />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default MyTasks
