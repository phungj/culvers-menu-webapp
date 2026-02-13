/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung
 * Created: 2/11/23
 */

/**
 * This is a React Component for displaying a single menu item.  It is specified to be displayed as
 * a Bootstrap styled card.  The properties it expects are as follows:
 *
 * itemName - The name of the menu item to add.
 * itemType - The type of the menu item to add.
 * itemSoy - A boolean representing whether the menu item to add contains soy.
 * itemEgg - A boolean representing whether the menu item to add contains eggs.
 * itemMilk - A boolean representing whether the menu item to add contains milk.
 * itemFish - A boolean representing whether the menu item to add contains fish.
 * itemPeanut - A boolean representing whether the menu item to add contains peanuts.
 * itemShellfish - A boolean representing whether the menu item to add contains shellfish.
 * itemTreeNut - A boolean representing whether the menu item to add contains tree nuts.
 * itemGluten - A boolean representing whether the menu item to add contains gluten.
 * itemSesame - A boolean representing whether the menu item to add contains sesame.
 *
 * @author Jonathan Phung
 * @version 02122023.1
 */

class MenuItem extends React.Component {
    /**
     * This function renders the MenuItem as a Bootstrap styled card in the Holy Grail format.
     *
     * @returns {JSX.Element} The MenuItem as JSX with its constituent components.
     */

    render() {
        return (
            <div className={"card h-100"}>
                <div className={"card-body"}>
                    <h5 className={"card-title"}>{this.props.itemName}</h5>
                    <h6 className={"card-subtitle mb-2"}>{this.props.itemType}</h6>
                    <h6 className={"card-subtitle mb-1"}>Allergens:</h6>
                    {this.#createAllergenPills()}
                </div>
            </div>
        );
    }

    #createAllergenPills = () => {
        const allergenPills = [];

        if(this.props.itemSoy) {
            allergenPills.push(<span key={`${this.props.itemName}:SoyAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Soy</span>)
        }

        if(this.props.itemEgg) {
            allergenPills.push(<span key={`${this.props.itemName}:EggAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Egg</span>)
        }

        if(this.props.itemMilk) {
            allergenPills.push(<span key={`${this.props.itemName}:MilkAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Milk</span>)
        }

        if(this.props.itemFish) {
            allergenPills.push(<span key={`${this.props.itemName}:FishAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Fish</span>)
        }

        if(this.props.itemPeanut) {
            allergenPills.push(<span key={`${this.props.itemName}:PeanutAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Peanut</span>)
        }

        if(this.props.itemShellfish) {
            allergenPills.push(<span key={`${this.props.itemName}:ShellfishAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Shellfish</span>)
        }

        if(this.props.itemTreeNut) {
            allergenPills.push(<span key={`${this.props.itemName}:TreeNutAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Tree Nut</span>)
        }

        if(this.props.itemGluten) {
            allergenPills.push(<span key={`${this.props.itemName}:GlutenAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Gluten</span>)
        }

        if(this.props.itemSesame) {
            allergenPills.push(<span key={`${this.props.itemName}:SesameAllergenPill`} className={"badge rounded-pill text-bg-warning allergen-pill"}>Sesame</span>)
        }

        return allergenPills.length === 0 ? <span className={"badge rounded-pill text-bg-success"}>None</span> : allergenPills;
    }
}