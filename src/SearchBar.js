/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 10: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React component for a search bar.  It expects one property, onSearchChange,
 * representing a handler function that expects a String representing the current search bar input
 * that is called when the search bar changes.  It will display the search bar as a text input
 * formatted with Bootstrap's form controls.
 *
 * @author Jonathan Phung
 * @version 02112023.1
 */

class SearchBar extends React.Component {
    /**
     * This function renders the SearchBar as a text input formatted with Bootstrap's form controls.
     * It also binds the SearchBar's onSearchChange property to the input's onChange property.
     *
     * @returns {JSX.Element} The SearchBar as JSX with its constituent components.
     */

    render() {
        return (
            <div className={"input-group mb-3"}>
                <span id={"search-bar-icon"} className={"input-group-text"}>
                    <i className="bi bi-search"></i>
                </span>

                <input type={"text"}
                       className={"form-control"}
                       placeholder={"Search..."}
                       aria-describedby={"search-bar-icon"}
                       onChange={this.props.onSearchChange}/>
            </div>
        );
    }
}