import StatusBadge from '../common/StatusBadge';

const VendorBreakdownTable = ({ vendors = [], loading = false }) => {
  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary-500 border-t-transparent" />
        </div>
      </div>
    );
  }

  if (vendors.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-text-muted">No vendors to display</p>
      </div>
    );
  }

  const totals = vendors.reduce(
    (acc, vendor) => ({
      submissions: acc.submissions + (vendor.submissions || 0),
      shortlisted: acc.shortlisted + (vendor.shortlisted || 0),
      rejected: acc.rejected + (vendor.rejected || 0),
    }),
    { submissions: 0, shortlisted: 0, rejected: 0 }
  );

  return (
    <div className="card overflow-hidden p-0">
      <table className="w-full">
        <thead>
          <tr>
            <th className="table-header">Vendor Name</th>
            <th className="table-header text-center">Submissions</th>
            <th className="table-header text-center">Shortlisted</th>
            <th className="table-header text-center">Rejected</th>
            <th className="table-header text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((vendor, index) => (
            <tr key={vendor.id || index} className="hover:bg-gray-50 border-b last:border-b-0">
              <td className="table-cell">
                <div>
                  <p className="font-medium text-text-primary">{vendor.name}</p>
                  <p className="text-xs text-text-muted">{vendor.email}</p>
                </div>
              </td>
              <td className="table-cell text-center">
                <span className="font-medium text-primary-500">
                  {vendor.submissions || 0}
                </span>
              </td>
              <td className="table-cell text-center">
                <span className="text-green-600 font-medium">
                  {vendor.shortlisted || 0}
                </span>
              </td>
              <td className="table-cell text-center">
                <span className="text-red-600 font-medium">
                  {vendor.rejected || 0}
                </span>
              </td>
              <td className="table-cell text-center">
                <StatusBadge
                  status={vendor.status || 'active'}
                  size="sm"
                />
              </td>
            </tr>
          ))}
          {/* Totals Row */}
          <tr className="bg-gray-50 font-semibold">
            <td className="table-cell">
              <span className="font-medium">Total</span>
            </td>
            <td className="table-cell text-center">
              <span className="text-primary-500">{totals.submissions}</span>
            </td>
            <td className="table-cell text-center">
              <span className="text-green-600">{totals.shortlisted}</span>
            </td>
            <td className="table-cell text-center">
              <span className="text-red-600">{totals.rejected}</span>
            </td>
            <td className="table-cell text-center">-</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default VendorBreakdownTable;
