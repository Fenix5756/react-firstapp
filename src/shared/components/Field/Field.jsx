import styles from "./Field.module.scss"

const Field = (props) => {
  const {
    className,
    id,
    label,
    type = 'text',
    value,
    onChange,
    ref,
    error,
  } = props

    return (
        <div className = {`${styles.field} ${className}`}>
          <label
            className = {styles.label}
            htmlFor = {id}
          >
            {label}
          </label>
          <input
            className = {`${styles.input} ${error ? styles.isInvalid : ''}`}
            id = {id}
            placeholder = " "
            autoComplete = "off"
            type = {type}
            value = {value}
            onChange = {onChange}
            ref = {ref}
          />
          {error && (
            <span className = {styles.error} title = {error}>{error}</span>
          )}
        </div>
    )
}

export default Field