import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../hooks/Loading";

const PaymentHistory = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    isPending,
    isError,
    data: payments = [],
    error,
  } = useQuery({
    queryKey: ["payments", user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/payments?email=${user.email}`);
      return res.data;
    },
  });
  if (isPending) return <Loading></Loading>;
  if (isError) return <span>{error.message}</span>;

  return (
    <div className="p-4">
      <h2 className="text-xl text-center font-bold mb-4">Payment History</h2>

      {payments?.length === 0 ? (
        <p className="text-center text-4xl text-gray-500 font-medium py-8">
          No Payment History Found
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th>#</th>
                <th>Parcel ID</th>
                <th>Amount</th>
                <th>Transaction ID</th>
                <th>Paid At</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment._id} className="hover:bg-gray-50">
                  <td>{index + 1}</td>
                  <td>{payment.parcelId}</td>
                  <td>${payment.amount}</td>
                  {/* Transaction ID truncate */}
                  <td
                    className="max-w-[100px] truncate  font-mono"
                    title={payment.transactionId}
                  >
                    {payment.transactionId}
                  </td>
                  <td>{new Date(payment.paid_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
