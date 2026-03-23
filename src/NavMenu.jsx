import {Link, useNavigate} from 'react-router'
import { useState } from 'react';
// import {scps} from './SCPs.js'

export default function NavMenu() {
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/?search=${search}`);
    }

    return (
        // <nav>
        //     {scps.map(({scp_id}) => (
        //         <div key={scp_id}>
        //                 {/* <Link  to={`/scps/${scp_id}`}>
        //                     {scp_id}
        //                 </Link> */}
                    
        //         </div>
        //     ))}
        // </nav>
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
                <div className='container'>
                        <Link className='navbar-brand' to='/'></Link>

                        <form className='d-flex' onSubmit={handleSearch}>
                            <input className='form-control me-2' type='search' placeholder='Search SCP' value={search} onChange={(e) => setSearch(e.target.value)} />
                            <button className='btn btn-outline-success' type='submit'>Search</button>
                        </form>
                </div>
        </nav>
    )
}

