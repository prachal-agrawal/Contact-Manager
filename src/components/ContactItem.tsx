import React from "react";
import { Contact } from "../features/contacts/types";
import "../styles/list.css";

interface ContactItemProps {
  contact: Contact;
  isSelected: boolean;
  onSelect: (checked: boolean) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ContactItem({ contact, isSelected, onSelect, onEdit, onDelete }: ContactItemProps) {
  const formatPhone = (phone: string): string => {
    const cleaned = phone.replace(/\s/g, "");
    if (cleaned.length === 10) {
      return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return phone;
  };

  const formatAddress = (contact: Contact): string => {
    const parts = [contact.addressLine1];
    if (contact.addressLine2) {
      parts.push(contact.addressLine2);
    }
    if (contact.state) {
      parts.push(contact.state);
    }
    if (contact.pinCode) {
      parts.push(contact.pinCode);
    }
    return parts.join(", ");
  };

  return (
    <tr className={isSelected ? "selected" : ""}>
      <td>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect(e.target.checked)}
          aria-label={`Select ${contact.fullName}`}
        />
      </td>
      <td>{contact.fullName}</td>
      <td>{formatPhone(contact.phone)}</td>
      <td>{contact.email}</td>
      <td>{formatAddress(contact)}</td>
      <td>
        <div className="action-buttons">
          <button className="btn-edit" onClick={onEdit} aria-label={`Edit ${contact.fullName}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11.3333 2.00001C11.5084 1.82491 11.7163 1.68697 11.9444 1.59501C12.1725 1.50305 12.4161 1.45911 12.6611 1.46568C12.9061 1.47225 13.1474 1.52918 13.3704 1.63285C13.5934 1.73652 13.7937 1.88472 13.96 2.06868C14.1263 2.25264 14.2551 2.46855 14.3393 2.7039C14.4235 2.93925 14.4613 3.18941 14.4507 3.43941C14.44 3.68941 14.3811 3.93441 14.2774 4.15741C14.1737 4.38041 14.0275 4.57674 13.8467 4.73334L13.3333 5.33334L10.6667 2.66668L11.18 2.06668C11.2747 1.97191 11.3861 1.89549 11.5086 1.84124C11.6311 1.78699 11.7624 1.75584 11.8967 1.74934C12.031 1.74284 12.1659 1.7611 12.2937 1.80324C12.4215 1.84538 12.5399 1.91068 12.6433 2.00001H11.3333ZM9.33333 4.00001L2.66667 10.6667V13.3333H5.33333L12 6.66668L9.33333 4.00001Z"
                fill="currentColor"
              />
            </svg>
            <span>Edit</span>
          </button>
          <button className="btn-delete" onClick={onDelete} aria-label={`Delete ${contact.fullName}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M2 4H3.33333H14M5.33333 4V2.66667C5.33333 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33334 6.66667 1.33334H9.33333C9.68696 1.33334 10.0261 1.47381 10.2761 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4M6.66667 7.33334V11.3333M9.33333 7.33334V11.3333M4 4L4.66667 13.3333C4.66667 13.687 4.80714 14.0261 5.05719 14.2761C5.30724 14.5262 5.64638 14.6667 6 14.6667H10C10.3536 14.6667 10.6928 14.5262 10.9428 14.2761C11.1929 14.0261 11.3333 13.687 11.3333 13.3333L12 4H4Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Delete</span>
          </button>
        </div>
      </td>
    </tr>
  );
}
