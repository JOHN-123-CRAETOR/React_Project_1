import PropTypes from 'prop-types';



function List(props){

const itemList = props.list;
const category = props.category;

const listItems = itemList.map(list => <li>{list.name}<b>:</b>  &nbsp; 
                                        <b>{list.calories}</b></li>);


return(
        <>
        <h3 className="category">{category}</h3>
        <ol className="listItems">{listItems}</ol>
        </>


);
}
export default List;




