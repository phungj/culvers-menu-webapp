/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React Component for the page footer.  It expects no properties.
 *
 * @author Jonathan Phung
 * @version 02122023.1
 */

class Footer extends React.Component {
    /**
     * This function renders the Footer as a paragraph with Bootstrap styling.
     *
     * @returns {JSX.Element} The Footer as JSX with its constituent components.
     */

    render() {
        return (
            <p className={"text-center"}>Ⓒ 2023 Culver's Franchising System, LLC, All Rights Reserved</p>
        );
    }
}