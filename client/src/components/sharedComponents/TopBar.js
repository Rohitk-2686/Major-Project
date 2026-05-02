import "./topbar.css"
import {CgProfile} from 'react-icons/cg'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const TopBar = ({ authToken, onSignOut }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleProfileClick = () => {
      if (!authToken) {
        navigate('/auth');
        return;
      }
      setMenuOpen((prev) => !prev);
    };

    const handleSignOut = () => {
      setMenuOpen(false);
      if (onSignOut) onSignOut();
      navigate('/auth');
    };

    return ( 

        <div className="topbar">
            <div className="topbarWrapper">
                <div className="topLeft">
                    <Link to="/" className="logo text-decoration-none">Swing Trading</Link>
                    </div>
        <div className="topRight">
          <button type="button" onClick={handleProfileClick} className="topbarIconContainer topbarIconButton">
            <CgProfile size="30px"/>
          </button>
          {menuOpen ? (
            <div className="profileMenu">
              <Link to="/account" className="profileMenuItem" onClick={() => setMenuOpen(false)}>
                Account Details
              </Link>
              <button type="button" className="profileMenuItem profileMenuSignOut" onClick={handleSignOut}>
                Sign Out
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
 
export default TopBar;
