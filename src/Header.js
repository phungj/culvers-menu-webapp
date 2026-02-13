/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React Component for the page header.  It expects no properties.
 *
 * @author Jonathan Phung
 * @version 02122023.1
 */

class Header extends React.Component {
    /**
     * This function renders the Header as an h1 element with Bootstrap styling.
     *
     * @returns {JSX.Element} The Header as JSX with its constituent components.
     */

    render() {
        return (
            <h1 className={"text-center mb-5"}>Culver's Menu</h1>
        );
    }
}