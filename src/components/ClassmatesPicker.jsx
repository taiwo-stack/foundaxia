import React from 'react';
import { Users } from 'lucide-react';
import '../styles/ClassmatesPicker.css';

// "Add classmates": other students enrolled in the same course, ticked to join the
// same class. Each ticked student gets their own copy of the class in their timetable.
export default function ClassmatesPicker({ candidates, selected, onChange }) {
  if (!candidates.length) return null;
  // Updater form, so quick taps in a row are never lost.
  const toggle = (id) => onChange(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  const allOn = selected.length === candidates.length;
  return (
    <div className="cmp">
      <div className="cmp-head">
        <span className="cmp-title"><Users size={15} /> Add classmates <small>(optional, for a group class)</small></span>
        <button type="button" className="cmp-all" onClick={() => onChange(allOn ? [] : candidates.map(c => c.id))}>
          {allOn ? 'Clear' : 'Select all'}
        </button>
      </div>
      <div className="cmp-list">
        {candidates.map(s => {
          const on = selected.includes(s.id);
          return (
            <label key={s.id} className={`cmp-chip${on ? ' on' : ''}`}>
              <input type="checkbox" checked={on} onChange={() => toggle(s.id)} />
              {s.full_name}
            </label>
          );
        })}
      </div>
      {selected.length > 0 && (
        <small className="cmp-note">This class will be added for {selected.length + 1} students.</small>
      )}
    </div>
  );
}
