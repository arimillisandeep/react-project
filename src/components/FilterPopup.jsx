function FilterPopup({
  department,
  setDepartment,
}) {
  return (
    <div className="filter">
      <label>Department</label>

      <select
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      >
        <option value="">All</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>
    </div>
  );
}

export default FilterPopup;