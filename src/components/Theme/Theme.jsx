import styles from "./Theme.module.css"

export function Theme(){

    function handleValueChange(event) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    meta.setAttribute("content", event.target.value);
  }
    return (

        <div className={styles.Theme}>
            <span>Theme:</span>
            <select defaultValue="Light Dark" onChange={handleValueChange}>
                <option value="Light Dark">System</option>
                <option value="Light">Light</option>
                <option value="Light Dark">Dark</option>
            </select>
        </div>


    );
}