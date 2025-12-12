type ListProps = {
  data: string[];
};

function List({ data }: ListProps) {
  const handleClick = (clic: string) => {
    console.log(clic);
  };
  return (
    <ul className="list-group">
      {data.map((item) => (
        <li
          // onClick={() => console.log(item)}
          onClick={() => handleClick(item)}
          key={item}
          className="list-group-item"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default List;
