/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React Component representing all the filter options the menu can be filtered by.  This
 * includes a SearchBar, TypeSelect, and AllergenSelect.  The properties it expects are as follows:
 *
 * onSearchChange - An event handler function that accepts an Event and stores the current user
 * input in the SearchBar whenever it changes.
 * onTypeSelectChange - An event handler function that accepts an Event and stores the current
 * selected menu item type in the TypeSelect whenever it changes.
 * onSoySwitchClick - An event handler function that accepts an Event and stores whether the soy
 * switch is enabled whenever it is clicked.
 * onEggSwitchClick - An event handler function that accepts an Event and stores whether the egg
 * switch is enabled whenever it is clicked.
 * onMilkSwitchClick - An event handler function that accepts an Event and stores whether the milk
 * switch is enabled whenever it is clicked.
 * onFishSwitchClick - An event handler function that accepts an Event and stores whether the fish
 * switch is enabled whenever it is clicked.
 * onPeanutSwitchClick - An event handler function that accepts an Event and stores whether the
 * peanut switch is enabled whenever it is clicked.
 * onShellfishSwitchClick - An event handler function that accepts an Event and stores whether the
 * shellfish switch is enabled whenever it is clicked.
 * onTreeNutSwitchClick - An event handler function that accepts an Event and stores whether the
 * tree nut switch is enabled whenever it is clicked.
 * onGlutenSwitchClick - An event handler function that accepts an Event and stores whether the
 * gluten switch is enabled whenever it is clicked.
 * onSesameSwitchClick - An event handler function that accepts an Event and stores whether the
 * sesame switch is enabled whenever it is clicked.
 *
 * @author Jonathan Phung
 * @version 02122023.1
 */

class FilterBar extends React.Component {
    /**
     * This function renders the FilterBar as a Holy Grail navigation bar with a SearchBar,
     * TypeSelect, and AllergenSelect.
     *
     * @returns {JSX.Element} The FilterBar as JSX with its constituent components.
     */

    render() {
        return (
            <div id={"filter-bar"} className={"HolyGrail-nav"}>
                <SearchBar onSearchChange={this.props.onSearchChange}/>
                <TypeSelect onTypeSelectChange={this.props.onTypeSelectChange}/>

                <AllergenSelect onSoySwitchClick={this.props.onSoySwitchClick}
                                onEggSwitchClick={this.props.onEggSwitchClick}
                                onMilkSwitchClick={this.props.onMilkSwitchClick}
                                onFishSwitchClick={this.props.onFishSwitchClick}
                                onPeanutSwitchClick={this.props.onPeanutSwitchClick}
                                onShellfishSwitchClick={this.props.onShellfishSwitchClick}
                                onTreeNutSwitchClick={this.props.onTreeNutSwitchClick}
                                onGlutenSwitchClick={this.props.onGlutenSwitchClick}
                                onSesameSwitchClick={this.props.onSesameSwitchClick}/>
            </div>
        );
    }
}