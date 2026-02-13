/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung, Dr. James Lembke
 * Created: 2/9/23
 */

/**
 * Window onload function - renders the application.
 */

window.onload = () => {
    ReactDOM.render(<App menuItems={menuItems}/>, document.getElementById('root'));
}
