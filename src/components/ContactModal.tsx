import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addContact, updateContact } from "../features/contacts/contactsSlice";
import { Contact } from "../features/contacts/types";
import { INDIAN_STATES } from "../features/contacts/constantData";
import "../styles/modal.css";

interface ContactModalProps {
  onClose: () => void;
  contact?: Contact | null;
}

export default function ContactModal({ onClose, contact }: ContactModalProps) {
  const dispatch = useDispatch();
  const isEditMode = !!contact;

  // Form state
  const [form, setForm] = useState({
    fullName: contact?.fullName || "",
    email: contact?.email || "",
    phone: contact?.phone || "",
    addressLine1: contact?.addressLine1 || "",
    addressLine2: contact?.addressLine2 || "",
    state: contact?.state || "",
    pinCode: contact?.pinCode || "",
  });

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Dropdown state
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [stateSearch, setStateSearch] = useState("");

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate required fields
    if (!form.fullName.trim()) {
      newErrors.fullName = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.addressLine1.trim()) {
      newErrors.addressLine1 = "Address Line 1 is required";
    }

    if (!form.pinCode.trim()) {
      newErrors.pinCode = "PinCode is required";
    } else if (!/^\d{6}$/.test(form.pinCode)) {
      newErrors.pinCode = "PinCode must be 6 digits";
    }

    // Validate phone (if provided, must contain only digits)
    if (form.phone && !/^\d+$/.test(form.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Phone must contain only digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (): void => {
    if (!validateForm()) {
      return;
    }

    const contactData: Contact = {
      id: contact?.id || `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      addressLine1: form.addressLine1.trim(),
      addressLine2: form.addressLine2.trim() || undefined,
      state: form.state,
      pinCode: form.pinCode.trim(),
    };

    if (isEditMode) {
      dispatch(updateContact(contactData));
    } else {
      dispatch(addContact(contactData));
    }

    onClose();
  };

  const handleChange = (field: string, value: string): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Filter states based on search
  const filteredStates = INDIAN_STATES.filter((state) => state.toLowerCase().includes(stateSearch.toLowerCase()));

  // Handle state selection
  const handleStateSelect = (state: string): void => {
    handleChange("state", state);
    setStateSearch(state);
    setIsDropdownOpen(false);
  };

  // Handle dropdown input change
  const handleStateInputChange = (value: string): void => {
    setStateSearch(value);
    setIsDropdownOpen(true);
    // Update form state with the input value (allows free text or exact match)
    handleChange("state", value);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      const target = event.target as HTMLElement;
      if (!target.closest(".state-dropdown-container")) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Sync stateSearch with form.state
  useEffect(() => {
    setStateSearch(form.state);
  }, [form.state]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditMode ? "Edit Contact" : "Add Contact"}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">
                Name <span className="required">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                value={form.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                placeholder="Enter name"
                className={errors.fullName ? "error" : ""}
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Contact No.</label>
              <input
                id="phone"
                type="text"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="Enter contact number"
                className={errors.phone ? "error" : ""}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">
                Email <span className="required">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="Enter email"
                className={errors.email ? "error" : ""}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="addressLine1">
                Address Line 1 <span className="required">*</span>
              </label>
              <input
                id="addressLine1"
                type="text"
                value={form.addressLine1}
                onChange={(e) => handleChange("addressLine1", e.target.value)}
                placeholder="Enter address line 1"
                className={errors.addressLine1 ? "error" : ""}
              />
              {errors.addressLine1 && <span className="error-message">{errors.addressLine1}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="addressLine2">Address Line 2 (Optional)</label>
              <input
                id="addressLine2"
                type="text"
                value={form.addressLine2}
                onChange={(e) => handleChange("addressLine2", e.target.value)}
                placeholder="Enter address line 2"
              />
            </div>

            <div className="form-group">
              <label htmlFor="state">State</label>
              <div className="state-dropdown-container">
                <div className="state-dropdown-input-wrapper">
                  <input
                    id="state"
                    type="text"
                    value={stateSearch}
                    onChange={(e) => handleStateInputChange(e.target.value)}
                    onFocus={() => setIsDropdownOpen(true)}
                    placeholder="Enter State"
                    className="state-dropdown-input"
                  />
                  <span
                    className={`state-dropdown-chevron ${isDropdownOpen ? "open" : ""}`}
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                {isDropdownOpen && (
                  <div className="state-dropdown-list">
                    {filteredStates.length > 0 ? (
                      filteredStates.map((state) => (
                        <div
                          key={state}
                          className={`state-dropdown-item ${form.state === state ? "selected" : ""}`}
                          onClick={() => handleStateSelect(state)}
                        >
                          {state}
                        </div>
                      ))
                    ) : (
                      <div className="state-dropdown-item no-results">No states found</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pinCode">
                PinCode <span className="required">*</span>
              </label>
              <input
                id="pinCode"
                type="text"
                value={form.pinCode}
                onChange={(e) => handleChange("pinCode", e.target.value)}
                placeholder="Enter pinCode"
                maxLength={6}
                className={errors.pinCode ? "error" : ""}
              />
              {errors.pinCode && <span className="error-message">{errors.pinCode}</span>}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleSubmit}>
            {isEditMode ? "Update Contact" : "Add Contact"}
          </button>
        </div>
      </div>
    </div>
  );
}
