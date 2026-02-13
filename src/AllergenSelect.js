/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React Component representing all the allergens the menu can be filtered by.
 * The properties it expects are as follows:
 *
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

class AllergenSelect extends React.Component {
    /**
     * This function renders the AllergenSelect as a series of Bootstrap formatted input groups with
     * their corresponding event handlers bound.
     *
     * @returns {JSX.Element} The AllergenSelect as JSX with its constituent components.
     */

    render() {
        return (
            <>
                <p className={"mb-2"}>Filter by Allergen:</p>

                <div className={"form-check form-switch"}>
                    <input id={"soy-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onSoySwitchClick}/>
                    <label htmlFor={"soy-switch"} className={"form-check-label"}>Soy Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"egg-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onEggSwitchClick}/>
                    <label htmlFor={"egg-switch"} className={"form-check-label"}>Egg Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"milk-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onMilkSwitchClick}/>
                    <label htmlFor={"milk-switch"} className={"form-check-label"}>Milk Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"fish-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onFishSwitchClick}/>
                    <label htmlFor={"fish-switch"} className={"form-check-label"}>Fish Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"peanut-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onPeanutSwitchClick}/>
                    <label htmlFor={"peanut-switch"} className={"form-check-label"}>Peanut Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"shellfish-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onShellfishSwitchClick}/>
                    <label htmlFor={"shellfish-switch"} className={"form-check-label"}>Shellfish Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"tree-nut-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onTreeNutSwitchClick}/>
                    <label htmlFor={"tree-nut-switch"} className={"form-check-label"}>Tree Nut Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"gluten-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onGlutenSwitchClick}/>
                    <label htmlFor={"gluten-switch"} className={"form-check-label"}>Gluten Free</label>
                </div>

                <div className={"form-check form-switch"}>
                    <input id={"sesame-switch"} className={"form-check-input"} type={"checkbox"} role={"switch"} onClick={this.props.onSesameSwitchClick}/>
                    <label htmlFor={"sesame-switch"} className={"form-check-label"}>Sesame Free</label>
                </div>
            </>
        );
    }
}