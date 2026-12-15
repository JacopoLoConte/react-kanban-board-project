import { AppContext } from '../App';
import { useContext } from 'react';

export default function UserProfile() {
    const { currentUser, handleLogout } = useContext(AppContext)

    return (
        <>
            <div className="user-profile">
                <img src={currentUser.photoURL} alt={currentUser.displayName} />
                <h3 className="user-name">{currentUser.displayName}</h3>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </div>
        </>
    )
}