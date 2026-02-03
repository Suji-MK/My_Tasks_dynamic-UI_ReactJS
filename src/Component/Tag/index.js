import './index.css'

const Tag = props => {
  const {tagDetails, onClickTag, activeTag} = props
  const {optionId, displayText} = tagDetails

  return (
    <li className="tagList">
      <button
        type="button"
        className={`${
          activeTag === optionId ? 'tagButton active' : 'tagButton'
        }`}
        onClick={() => onClickTag(optionId)}
      >
        {displayText}
      </button>
    </li>
  )
}

export default Tag
