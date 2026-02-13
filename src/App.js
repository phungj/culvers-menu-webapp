/*
 * Course: SE 2840 051
 * Term: Winter 22-23
 * Lab 8: React Menu Filter
 * Name: Jonathan Phung, Dr. James Lembke
 * Created: 2/9/23
 */

/**
 * This is the main React component for an application that allows a user to filter a restaurant
 * menu by dish name, type, and allergens.  Specifically, this application is for the Culver's menu,
 * but it can imaginably be extended to any manu-based search application, such as for other
 * restaurants or online shopping, and could be dynamically queried for the data.  It expects no
 * properties.  Menu items should have a name, type, and booleans representing whether they contain
 * the FDA's big nine allergens.
 *
 * Discussions were also had regarding event handlers and the reduction of stamp coupling and
 * passing values vs. events to such functions, which will be considered in the future but was not
 * otherwise required for this lab.
 *
 * @author Jonathan Phung
 * @version 02152023.1
 */

class App extends React.Component {
    /**
     * This constructor constructs a new App by initializing its state with various input variables
     * that will not filter the menu at all.
     *
     * @param props The properties of this React Component, of which there should be none.
     */

    constructor(props) {
        super(props);

        this.state = {
            searchString: "",
            typeSelection: "All",

            soyFilter: false,
            eggFilter: false,
            milkFilter: false,
            fishFilter: false,
            peanutFilter: false,
            shellfishFilter: false,
            treeNutFilter: false,
            glutenFilter: false,
            sesameFilter: false,

            menuItems: []
        };
    }

    /**
     * This function is executed after the Component is mounted for the first time.  It is intended
     * to simulate the retrieval of the necessary data for this application.  While it is not
     * strictly necessary for this lab, especially since the data is hardcoded, I still wished
     * to follow the best lifecycle practices for this lab as much as possible.
     */

    async componentDidMount() {
        this.setState({
            menuItems: [
                {
                    name: "ButterBurger",
                    soy: true,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: true,
                    type: "Burger"
                },
                {
                    name: "ButterBurger Cheese",
                    soy: true,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: true,
                    type: "Burger"
                },
                {
                    name: "Mushroom & Swiss ButterBurger",
                    soy: true,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: true,
                    type: "Burger"
                },
                {
                    name: "Sourdough Melt",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Burger"
                },
                {
                    name: "The Culver's Bacon Deluxe",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    type: "Burger"
                },
                {
                    name: "The Culver's Deluxe",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: true,
                    type: "Burger"
                },
                {
                    name: "Wisconsin Swiss Melt",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Burger"
                },
                {
                    name: "Crispy Chicken Sandwich",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: true,
                    type: "Chicken"
                },
                {
                    name: "Grilled Chicken Sandwich",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Chicken"
                },
                {
                    name: "Original Chicken Tenders",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Chicken"
                },
                {
                    name: "Spicy Crispy Chicken Sandwich",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: true,
                    type: "Chicken"
                },
                {
                    name: "Coleslaw",
                    soy: false,
                    egg: true,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Side"
                },
                {
                    name: "Crinkle Cut Fries",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Side"
                },
                {
                    name: "Mashed Potatoes & Gravy",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Side"
                },
                {
                    name: "Steamed Broccoli",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Side"
                },
                {
                    name: "Wisconsin Cheddar Cheese Sauce",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Side"
                },
                {
                    name: "Chocolate Concrete Mixer made with OREO",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Chocolate Concrete Mixer made with Reese's",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: true,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Cookie Dough Concrete Mixer",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Mint Concrete Mixer made with OREO",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Salted Caramel Concrete Mixer made with Brownie",
                    soy: false,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Salted Caramel Concrete Mixer made with Cookie Dough",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Salted Caramel Concrete Mixer made with Reese's Peanut Butter Cups",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: true,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Vanilla Concrete Mixer made with Butterfinger",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: true,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Vanilla Concrete Mixer made with Heath English Toffee Bars",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: true,
                    gluten: false,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Vanilla Concrete Mixer made with OREO",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Vanilla Concrete Mixer made with Reese's",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: true,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Chocolate Cake Cone",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Chocolate Dish",
                    soy: false,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Chocolate Waffle Cone",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Vanilla Cake Cone",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Vanilla Dish",
                    soy: false,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Vanilla Waffle Cone",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Dessert"
                },
                {
                    name: "Butterfly Jumbo Shrimp Basket",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: true,
                    peanut: false,
                    shellfish: true,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Seafood"
                },
                {
                    name: "Butterfly Jumbo Shrimp Dinner",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: true,
                    peanut: false,
                    shellfish: true,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Seafood"
                },
                {
                    name: "North Atlantic Cod Dinner",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: true,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Seafood"
                },
                {
                    name: "North Atlantic Cod Filet Sandwich",
                    soy: true,
                    egg: true,
                    milk: true,
                    fish: true,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Seafood"
                },
                {
                    name: "Chicken Cashew Salad with Grilled Chicken",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: true,
                    gluten: false,
                    sesame: false,
                    type: "Salad"
                },
                {
                    name: "Cranberry Bacon Bleu Salad with Grilled Chicken",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Salad"
                },
                {
                    name: "Culver's® Vinaigrette",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dressing"
                },
                {
                    name: "Garden Fresco Salad",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Salad"
                },
                {
                    name: "Garden Fresco Salad with Grilled Chicken",
                    soy: false,
                    egg: false,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: true,
                    sesame: false,
                    type: "Salad"
                },
                {
                    name: "Honey Mustard Dressing",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dressing"
                },
                {
                    name: "Ken's® Blue Cheese Dressing",
                    soy: false,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dressing"
                },
                {
                    name: "Ken's® Country French",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dressing"
                },
                {
                    name: "Ken's® Raspberry Vinaigrette",
                    soy: false,
                    egg: false,
                    milk: false,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dressing"
                },
                {
                    name: "Buttermilk Ranch Dressing",
                    soy: false,
                    egg: true,
                    milk: true,
                    fish: false,
                    peanut: false,
                    shellfish: false,
                    treeNut: false,
                    gluten: false,
                    sesame: false,
                    type: "Dressing"
                }
            ]
        })
    }

    /**
     * This function renders the App with a Header, FilterBar and MenuGrid in the Holy Grail body,
     * and Footer with their corresponding event handlers and data.
     *
     * @returns {JSX.Element} The App as JSX with its constituent components.
     */

    render() {
        return (
            <>
                <Header/>

                <div className={"HolyGrail-body"}>
                    <FilterBar onSearchChange={this.#onSearchChange}
                               onTypeSelectChange={this.#onTypeSelectChange}
                               onSoySwitchClick={this.#onSoySwitchClick}
                               onEggSwitchClick={this.#onEggSwitchClick}
                               onMilkSwitchClick={this.#onMilkSwitchClick}
                               onFishSwitchClick={this.#onFishSwitchClick}
                               onPeanutSwitchClick={this.#onPeanutSwitchClick}
                               onShellfishSwitchClick={this.#onShellfishSwitchClick}
                               onTreeNutSwitchClick={this.#onTreeNutSwitchClick}
                               onGlutenSwitchClick={this.#onGlutenSwitchClick}
                               onSesameSwitchClick={this.#onSesameSwitchClick}/>

                    <MenuGrid>{this.#filterMenuItems()}</MenuGrid>
                </div>

                <Footer/>
            </>
        );
    }

    #onSearchChange = event => {
        this.setState({
           searchString: event.target.value
        });
    }

    #onTypeSelectChange = event => {
        this.setState({
            typeSelection: event.target.value
        });
    }

    #onSoySwitchClick = event => {
        this.setState({
           soyFilter: event.target.checked
        });
    }

    #onEggSwitchClick = event => {
        this.setState({
            eggFilter: event.target.checked
        });
    }

    #onMilkSwitchClick = event => {
        this.setState({
            milkFilter: event.target.checked
        });
    }

    #onFishSwitchClick = event => {
        this.setState({
            fishFilter: event.target.checked
        });
    }

    #onPeanutSwitchClick = event => {
        this.setState({
            peanutFilter: event.target.checked
        });
    }

    #onShellfishSwitchClick = event => {
        this.setState({
            shellfishFilter: event.target.checked
        });
    }

    #onTreeNutSwitchClick = event => {
        this.setState({
            treeNutFilter: event.target.checked
        });
    }

    #onGlutenSwitchClick = event => {
        this.setState({
            glutenFilter: event.target.checked
        });
    }

    #onSesameSwitchClick = event => {
        this.setState({
            sesameFilter: event.target.checked
        });
    }

    #filterMenuItemAllergens = menuItems => {
        let filteredMenuItems = menuItems;

        if(this.state.soyFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.soy);
        }

        if(this.state.eggFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.egg);
        }

        if(this.state.milkFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.milk);
        }

        if(this.state.fishFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.fish);
        }

        if(this.state.peanutFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.peanut);
        }

        if(this.state.shellfishFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.shellfish);
        }

        if(this.state.treeNutFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.treeNut);
        }

        if(this.state.glutenFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.gluten);
        }

        if(this.state.sesameFilter) {
            filteredMenuItems = filteredMenuItems.filter(menuItem => !menuItem.sesame);
        }

        return filteredMenuItems;
    }

    #filterMenuItems = () => {
        const typeSelection = this.state.typeSelection;

        let filteredMenuItems = this.state.menuItems;

        filteredMenuItems = filteredMenuItems.filter(menuItem => menuItem.name.toLowerCase()
                                                          .includes(this.state.searchString.toLowerCase()));

        if(typeSelection !== "All") {
            filteredMenuItems = filteredMenuItems.filter(menuItem => menuItem.type === typeSelection);
        }

        filteredMenuItems = this.#filterMenuItemAllergens(filteredMenuItems);

        return filteredMenuItems.map(menuItem => {
            return (
                <div className={"col"} key={menuItem.name}>
                    <MenuItem itemName={menuItem.name}
                              itemType={menuItem.type}
                              itemSoy={menuItem.soy}
                              itemEgg={menuItem.egg}
                              itemMilk={menuItem.milk}
                              itemFish={menuItem.fish}
                              itemPeanut={menuItem.peanut}
                              itemShellfish={menuItem.shellfish}
                              itemTreeNut={menuItem.treeNut}
                              itemGluten={menuItem.gluten}
                              itemSesame={menuItem.sesame}/>
                </div>
            );
        });
    }
}
