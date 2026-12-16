import { AppContext } from '../App';
import { useContext } from 'react';
import { Button, Image } from "react-bootstrap";

export default function UserProfile() {
    const { currentUser, handleLogout } = useContext(AppContext)
    const displayName = currentUser.displayName || "User"

    return (
        <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 gap-sm-3">
            {currentUser.photoURL && (
                <Image
                    src={currentUser.photoURL}
                    alt=""
                    roundedCircle
                    width={44}
                    height={44}
                    className="flex-shrink-0"
                />
            ) }
            <div className="flex-grow-1">
                <p className="fw-semibold text-truncate mb-0">{displayName}</p>
                {currentUser.email && (
                    <small className="text-body-secondary text-truncate d-block">{currentUser.email}</small>
                )}
            </div>
            <Button variant="outline-secondary" size="sm" className="ms-auto ms-lg-0 flex-shrink-0" onClick={handleLogout}>
                Sign out
            </Button>
        </div>
    )
}