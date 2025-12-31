const memberships = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$49',
    period: '/month'
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: '$129',
    period: '/3 months'
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '$449',
    period: '/year'
  }
];

const MembershipSelection = ({ selectedMembership, onChange }) => {
  return (
    <div className="form-section">
      <h3>Select Membership</h3>
      <div className="membership-options">
        {memberships.map((membership) => (
          <label
            key={membership.id}
            className={`membership-option ${selectedMembership === membership.id ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="membership"
              value={membership.id}
              checked={selectedMembership === membership.id}
              onChange={(e) => onChange(e.target.value)}
            />
            <div className="membership-content">
              <h4>{membership.name}</h4>
              <p className="membership-price">
                {membership.price}
                <span>{membership.period}</span>
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default MembershipSelection;
