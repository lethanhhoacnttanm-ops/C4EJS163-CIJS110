import React from "react";

const list = ({ Allproducts, isCategories}) => {

    const filterproduct = isCategories === "All product" ? Allproducts : Allproducts.filter( p => p.categories === isCategories)
    return (

        <div>
            <h1>This is list {isCategories}</h1>
            <div>
                {filterproduct.map(item => (
                    <li key={item.id}>{item.price}</li>
                ))}
            </div>
        </div>

    )
}

export default list 