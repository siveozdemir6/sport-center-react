const AdditionalOptions = ({ formData, onChange }) => {
  return (
    <div className="form-section">
      <h3>Additional Information</h3>
      <div className="form-group full-width">
        <label htmlFor="fitnessGoals">Fitness Goals (Optional)</label>
        <textarea
          id="fitnessGoals"
          name="fitnessGoals"
          value={formData.fitnessGoals}
          onChange={onChange}
          rows="3"
          placeholder="Tell us about your fitness goals..."
        ></textarea>
      </div>
      <div className="checkbox-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={onChange}
            required
          />
          <span>I agree to the Terms & Conditions *</span>
        </label>
      </div>
      <div className="checkbox-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="newsletter"
            checked={formData.newsletter}
            onChange={onChange}
          />
          <span>Subscribe to our newsletter for updates and offers</span>
        </label>
      </div>
    </div>
  );
};

export default AdditionalOptions;
