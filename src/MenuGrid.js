/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React Component for displaying all the menu items in a grid.  The grid is specified
 * to have three columns and follow the Holy Grail format.  It expects one property, children,
 * representing the MenuItems to display.
 *
 * @author Jonathan Phung
 * @version 02122023.1
 */

class MenuGrid extends React.Component {
    /**
     * This function renders the MenuGrid as a Bootstrap styled grid in the Holy Grail format.  The
     * children of this Component are placed in the body as the menu items to display.
     *
     * @returns {JSX.Element} The MenuGrid as JSX with its constituent components.
     */

    render() {
        return (
            <div className={"row row-cols-3 g-4 HolyGrail-content height-limit"}>
                {this.props.children}
            </div>
        );
    }
}