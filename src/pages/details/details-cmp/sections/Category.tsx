import React from "react";
import {IEvent} from "../../../../models/Event";
import {getHeatsCategories} from "../../../../utils/heat-categories";

export const Category: React.FC<{ event: IEvent }> = ({ event }) => {
    return (
        <div className="resaluts-container">
            <div className="categories">
                <h2 className="panel-title">קטגוריות</h2>
                {getHeatsCategories(event.heats).map((heat, index) =>
                    <div key={index} className="category-group">
                        <h3 className="panel-subtitle">מקצה {heat.title}</h3>
                        {heat.groups.map(group =>
                            <div key={group.title} className="category-row">
                                {group.title && <span className="category-row__title">{group.title}</span>}
                                {group.categories.length > 0 && <ul className="chip-list">
                                    {group.categories.map(category => <li className="chip" key={category}>{category}</li>)}
                                </ul>}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div >
    )
}
