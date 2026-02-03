import './index.css'

const Tasks = props => {
  const {details} = props
  const {task, tag} = details

  return (
    <li className="taskList">
      <p className="tagName">{task}</p>
      <p className="taskTag">{tag}</p>
    </li>
  )
}

export default Tasks
