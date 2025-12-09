import React from "react";
import { useSelector } from "react-redux";

/**
 * HIGHER-ORDER COMPONENT: withRole
 * Adds role-based access control to any component
 * Only renders the wrapped component if user has required role
 *
 * @param {React.Component} Component - The component to wrap
 * @param {string} requiredRole - The role required to render this component
 * @returns {React.Component} - Enhanced component with role check
 */
function withRole(Component, requiredRole) {
  function WithRoleComponent(props) {
    const role = useSelector((state) => state.auth.role);

    // Don't render if user doesn't have required role
    if (role !== requiredRole) {
      return null;
    }

    // Render the wrapped component with all its props
    return <Component {...props} />;
  }

  WithRoleComponent.displayName = `withRole(${
    Component.displayName || Component.name || "Component"
  })`;

  return WithRoleComponent;
}

export default withRole;
