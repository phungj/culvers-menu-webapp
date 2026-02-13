/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React Component representing all the food types the menu can be filtered by.  It
 * expects one property, onTypeSelectChange, representing an event handler function that accepts an
 * Event and stores the current selected menu item type in the TypeSelect whenever it changes.
 *
 * @author Jonathan Phung
 * @version 02122023.1
 */

class TypeSelect extends React.Component {
    /**
     * This function renders the TypeSelect as a Bootstrap formatted dropdown menu with its
     * corresponding options and event handler bound.
     *
     * @returns {JSX.Element} The TypeSelect as JSX with its constituent components.
     */

    render() {
        return (
            <>
                <p className={"mb-2"}>Filter by Item Type:</p>

                <select className={"form-select mb-3"} onChange={this.props.onTypeSelectChange}>
                    <option value={"All"} selected>All</option>
                    <option value={"Burger"}>Burger</option>
                    <option value={"Chicken"}>Chicken</option>
                    <option value={"Side"}>Side</option>
                    <option value={"Dessert"}>Dessert</option>
                    <option value={"Seafood"}>Seafood</option>
                    <option value={"Salad"}>Salad</option>
                    <option value={"Dressing"}>Dressing</option>
                </select>
            </>
        );
    }
}