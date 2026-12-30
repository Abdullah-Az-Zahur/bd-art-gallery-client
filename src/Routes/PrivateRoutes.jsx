import { useContext } from 'react';
import PropTypes from 'prop-types';
import { AuthContext } from '../providers/AuthProvider';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoutes = ({children}) => {
    const {user, loader}= useContext(AuthContext);
    const location = useLocation();
    // console.log(location.pathname)

    if(loader){
        return <span className="loading loading-spinner loading-lg"></span>
    }
    if (user) {
        return children;
    }

    return <Navigate state={{ from: location.pathname }} to="/login" replace />;
};

PrivateRoutes.propTypes = {
    children: PropTypes.node.isRequired,
};

export default PrivateRoutes;