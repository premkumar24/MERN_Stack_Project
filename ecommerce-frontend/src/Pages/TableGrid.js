import styles from './tablegrid.module.css'

function TableGrid({ headers, data }) {

    const getKeys = (data) =>{
        return Object.keys(data)
    }
    return (
        <div className={styles.tableContainer}>
            <table>
                <thead>
                    <th>SI.NO</th>
                    {headers.map((items,index)=>(
                        <th key={index}>{items}</th>
                    ))}
                </thead>
                <tbody>
                    {data.map((items,index)=>(
                        <tr>
                        <td>{index+1}</td>
                        {getKeys(items).map((datas,index)=>(
                            <td key={index}>{items[datas]}</td>
                        ))}
                        </tr>
                    ))}
                    
                </tbody>
            </table>
        </div>
    )
}

export default TableGrid;