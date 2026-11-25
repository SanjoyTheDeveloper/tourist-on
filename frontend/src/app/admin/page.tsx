'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Plus, RefreshCw, Calendar,
  Phone, Trash2, Package, Lock, LogOut,
  Eye, EyeOff, ShieldCheck, UserPlus, Loader2,
  UploadCloud, X
} from 'lucide-react';
import { Booking, CallbackRequest, TourPackage, AdminUser } from '@/types';
import { api, getStoredToken, setStoredToken } from '@/lib/api';
import Toast from '@/components/Toast';

export default function AdminPage() {
  // Auth state
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [loginUserId, setLoginUserId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<'bookings' | 'callbacks' | 'packages' | 'users'>('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [callbacks, setCallbacks] = useState<CallbackRequest[]>([]);
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(false);

  // New package form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('International');
  const [duration, setDuration] = useState('5N / 6D');
  const [price, setPrice] = useState('45000');
  const [rating, setRating] = useState('4.8');
  const [location, setLocation] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [submittingPackage, setSubmittingPackage] = useState(false);

  // New admin user form state
  const [newAdminId, setNewAdminId] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');
  const [creatingAdmin, setCreatingAdmin] = useState(false);

  const [toast, setToast] = useState<{ title: string; message: string; type?: 'success' | 'error' } | null>(null);

  const showToast = (title: string, message: string, type: 'success' | 'error' = 'success') => {
    setToast({ title, message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [bookingsData, callbacksData, packagesData, usersData] = await Promise.all([
        api.getBookings(),
        api.getCallbacks(),
        api.getPackages(),
        api.getAdminUsers()
      ]);
      setBookings(bookingsData);
      setCallbacks(callbacksData);
      setPackages(packagesData);
      setAdminUsers(usersData);
    } catch (err: any) {
      if (err.message?.toLowerCase().includes('unauthorized') || err.message?.includes('401')) {
        setStoredToken(null);
        setCurrentUser(null);
      } else {
        showToast('Connection Error', err.message || 'Could not load records from server.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const verifySession = async () => {
      const token = getStoredToken();
      if (!token) {
        setCheckingAuth(false);
        return;
      }
      try {
        const res = await api.adminMe();
        if (res.authenticated) {
          setCurrentUser(res.userId);
          await loadData();
        } else {
          setStoredToken(null);
        }
      } catch {
        setStoredToken(null);
      } finally {
        setCheckingAuth(false);
      }
    };
    verifySession();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await api.adminLogin(loginUserId, loginPassword);
      setCurrentUser(res.userId);
      setLoginUserId('');
      setLoginPassword('');
      await loadData();
    } catch (err: any) {
      setLoginError(err.message || 'Invalid User ID or Password.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await api.adminLogout();
    setCurrentUser(null);
    setBookings([]);
    setCallbacks([]);
    setAdminUsers([]);
  };

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      await api.updateBookingStatus(bookingId, newStatus);
      setBookings((prev) =>
        prev.map((b) => (b.bookingId === bookingId ? { ...b, status: newStatus } : b))
      );
      showToast('Status Updated', `Booking ${bookingId} marked as ${newStatus}.`);
    } catch (err: any) {
      showToast('Error', err.message || 'Could not update booking status.', 'error');
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    try {
      await api.deleteBooking(bookingId);
      setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
      showToast('Booking Removed', `Reservation ${bookingId} has been deleted.`);
    } catch (err: any) {
      showToast('Error', err.message || 'Could not delete booking.', 'error');
    }
  };

  const handleDeleteCallback = async (id: string) => {
    try {
      await api.deleteCallback(id);
      setCallbacks((prev) => prev.filter((c) => c.id !== id));
      showToast('Inquiry Removed', `Callback request ${id} has been deleted.`);
    } catch (err: any) {
      showToast('Error', err.message || 'Could not delete inquiry.', 'error');
    }
  };

  const handleDeletePackage = async (id: string) => {
    try {
      await api.deletePackage(id);
      setPackages((prev) => prev.filter((p) => p.id !== id));
      showToast('Package Removed', `Tour package ${id} has been deleted.`);
    } catch (err: any) {
      showToast('Error', err.message || 'Could not delete package.', 'error');
    }
  };

  const handleImageFile = async (file: File) => {
    const lower = file.name.toLowerCase();
    const isImageExt = /\.(png|jpe?g|webp|gif|avif|jfif|bmp|svg)$/i.test(lower);
    if (!file.type.startsWith('image/') && !isImageExt) {
      showToast('Invalid File', 'Please drop a valid image file (PNG, JPG, WEBP).', 'error');
      return;
    }
    setUploadingImage(true);
    setImageFileName(file.name);
    const localPreview = URL.createObjectURL(file);
    setImagePreview(localPreview);

    try {
      const res = await api.uploadImage(file);
      setImageUrl(res.imageUrl);
      showToast('Image Uploaded', `${file.name} is ready to publish.`);
    } catch (err: any) {
      setImagePreview(null);
      setImageFileName(null);
      setImageUrl('');
      if (err.message?.toLowerCase().includes('authentication') || err.message?.includes('401')) {
        setStoredToken(null);
        setCurrentUser(null);
      }
      showToast('Upload Failed', err.message || 'Could not upload image.', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleCreatePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location) return;
    setSubmittingPackage(true);

    try {
      const created = await api.createPackage({
        title,
        category,
        duration,
        price: parseFloat(price) || 30000,
        rating: parseFloat(rating) || 4.8,
        location,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
      });

      setPackages((prev) => [...prev, created]);
      showToast(
        'Package Published!',
        `"${created.title}" (${created.id}) is now live on the home page.`
      );

      setTitle('');
      setLocation('');
      setImageUrl('');
      setImagePreview(null);
      setImageFileName(null);
    } catch (err: any) {
      showToast('Error', err.message || 'Could not save package.', 'error');
    } finally {
      setSubmittingPackage(false);
    }
  };

  const handleCreateAdminUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newAdminPassword !== confirmAdminPassword) {
      showToast('Password Mismatch', 'Passwords do not match.', 'error');
      return;
    }
    setCreatingAdmin(true);
    try {
      const created = await api.createAdminUser(newAdminId, newAdminPassword);
      setAdminUsers((prev) => [...prev, created]);
      showToast('Admin Added!', `User ID "${created.userId}" can now log in to the Admin Dashboard.`);
      setNewAdminId('');
      setNewAdminPassword('');
      setConfirmAdminPassword('');
    } catch (err: any) {
      showToast('Error', err.message || 'Could not create admin user.', 'error');
    } finally {
      setCreatingAdmin(false);
    }
  };

  // Loading Screen
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#F6F8FA] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#065F46]" />
      </div>
    );
  }

  // Admin Login Screen
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#F6F8FA] flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </Link>
            <span className="text-sm font-extrabold text-slate-900">
              Let&apos;s <span className="text-[#22C55E]">Wander</span>
            </span>
          </div>

          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#065F46] text-white flex items-center justify-center mx-auto mb-3 shadow-md">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-900">Admin Portal Login</h1>
            <p className="text-xs text-slate-500 mt-1">
              Sign in with your Administrator User ID and Password
            </p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Username (Email)</label>
              <input
                type="text"
                required
                value={loginUserId}
                onChange={(e) => setLoginUserId(e.target.value)}
                placeholder="nabarat03.j@gmail.com"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065F46]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your Password"
                  className="w-full px-4 py-2.5 pr-10 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065F46]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[#065F46] hover:bg-[#054d38] text-white py-3 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center text-[11px] text-slate-400">
            Default credentials: <span className="font-mono font-bold text-slate-600">nabarat03.j@gmail.com</span> / <span className="font-mono font-bold text-slate-600">admin123</span>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-[#F6F8FA] text-slate-800 flex flex-col">
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Admin Top Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </Link>

            <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>

            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#065F46] flex items-center justify-center text-white font-bold text-xs">
                LW
              </div>
              <div>
                <h1 className="text-sm font-extrabold text-slate-900 leading-none">Admin Dashboard</h1>
                <p className="text-[10px] text-slate-400">Signed in as <span className="font-bold text-[#065F46]">{currentUser}</span></p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab('packages')}
              className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#065F46] hover:bg-[#054d38] px-3.5 py-1.5 rounded-lg shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Package</span>
            </button>
            <button
              onClick={loadData}
              disabled={loading}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 px-3 py-1.5 rounded-lg shadow-sm transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Summary Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Bookings</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1">{bookings.length}</h3>
              <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Active customer reservations</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#065F46] flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Callback Requests</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1">{callbacks.length}</h3>
              <p className="text-[11px] text-blue-600 font-medium mt-0.5">Pending expert follow-ups</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tour Packages</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1">{packages.length}</h3>
              <p className="text-[11px] text-amber-600 font-medium mt-0.5">Published destinations</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex overflow-x-auto border-b border-slate-200 bg-white rounded-t-2xl px-6 pt-3 gap-3 shadow-sm">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'bookings'
                ? 'border-[#065F46] text-[#065F46]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Customer Bookings</span>
            <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-bold">
              {bookings.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('callbacks')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'callbacks'
                ? 'border-[#065F46] text-[#065F46]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>Callback Inquiries</span>
            <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-bold">
              {callbacks.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('packages')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'packages'
                ? 'border-[#065F46] text-[#065F46]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Manage Packages</span>
            <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-bold">
              {packages.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'users'
                ? 'border-[#065F46] text-[#065F46]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Users</span>
            <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-bold">
              {adminUsers.length}
            </span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-b-2xl p-6 border-x border-b border-slate-200 shadow-sm">
          
          {/* TAB 1: Bookings Table */}
          {activeTab === 'bookings' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Customer Reservations</h3>
                <p className="text-xs text-slate-400">Update reservation statuses or manage customer bookings</p>
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 uppercase border-b border-slate-200">
                      <th className="py-3 px-4">Booking ID</th>
                      <th className="py-3 px-4">Package</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Travel Date</th>
                      <th className="py-3 px-4">Guests</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-400">No bookings recorded yet.</td>
                      </tr>
                    ) : bookings.map((b) => (
                      <tr key={b.bookingId} className="hover:bg-slate-50/75 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-[#065F46]">{b.bookingId}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-900 max-w-[200px] truncate" title={b.packageTitle}>
                          {b.packageTitle}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-800">{b.customerName}</td>
                        <td className="py-3.5 px-4">
                          <div className="text-slate-900 font-medium">{b.email}</div>
                          <div className="text-slate-400 text-[11px]">{b.phone}</div>
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-700">{b.travelDate}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-800">{b.guests}</td>
                        <td className="py-3.5 px-4">
                          <select
                            value={b.status}
                            onChange={(e) => handleStatusChange(b.bookingId, e.target.value)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border outline-none cursor-pointer ${
                              b.status === 'Confirmed'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : b.status === 'Pending'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : 'bg-rose-50 text-rose-700 border-rose-200'
                            }`}
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Pending">Pending</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => handleDeleteBooking(b.bookingId)}
                            title="Delete booking"
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: Callbacks Table */}
          {activeTab === 'callbacks' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Callback Inquiries</h3>
                <p className="text-xs text-slate-400">Custom trip requests submitted by travelers</p>
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 uppercase border-b border-slate-200">
                      <th className="py-3 px-4">Request ID</th>
                      <th className="py-3 px-4">Customer Name</th>
                      <th className="py-3 px-4">Phone Number</th>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4">Preferred Date</th>
                      <th className="py-3 px-4">Special Notes</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {callbacks.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-400">No callback inquiries yet.</td>
                      </tr>
                    ) : callbacks.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/75 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-blue-700">{c.id}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">{c.name}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-700">{c.phone}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                            {c.destination}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-700">{c.preferredDate}</td>
                        <td className="py-3.5 px-4 text-slate-600 italic max-w-xs truncate" title={c.notes}>{c.notes || '—'}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => handleDeleteCallback(c.id)}
                            title="Delete callback"
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: Manage Packages */}
          {activeTab === 'packages' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-2">
              <div className="lg:col-span-5">
                <div className="mb-4">
                  <h3 className="text-base font-extrabold text-slate-900">Add New Tour Package</h3>
                  <p className="text-xs text-slate-400">Publish a new tour package directly to the home page</p>
                </div>

                <form onSubmit={handleCreatePackage} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Package Title *</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Bali Tropical Island Dream"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                      >
                        <option value="International">International</option>
                        <option value="Domestic">Domestic</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Duration</label>
                      <input
                        type="text"
                        required
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        placeholder="e.g. 5N / 6D"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Price (৳)</label>
                      <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Rating</label>
                      <input
                        type="number"
                        step="0.1"
                        min="1.0"
                        max="5.0"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Location *</label>
                      <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Bali"
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Package Cover Image</label>
                    {imagePreview ? (
                      <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 h-40 group">
                        <img
                          src={imagePreview}
                          alt="Package preview"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/35 flex items-center justify-between p-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                          <span className="text-xs font-semibold text-white truncate max-w-[200px] bg-black/50 px-2.5 py-1 rounded-lg">
                            {uploadingImage ? 'Uploading...' : imageFileName || 'Uploaded'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setImagePreview(null);
                              setImageFileName(null);
                              setImageUrl('');
                            }}
                            className="p-1.5 rounded-full bg-white text-slate-800 hover:bg-rose-50 hover:text-rose-600 shadow transition-colors"
                            title="Remove image"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragging(false);
                          const droppedFile = e.dataTransfer.files?.[0];
                          if (droppedFile) handleImageFile(droppedFile);
                        }}
                        className={`flex flex-col items-center justify-center h-36 rounded-2xl border-2 border-dashed cursor-pointer transition-all ${
                          isDragging
                            ? 'border-[#065F46] bg-emerald-50/70 scale-[1.01]'
                            : 'border-slate-300 bg-slate-50 hover:bg-slate-100/70 hover:border-slate-400'
                        }`}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const selected = e.target.files?.[0];
                            if (selected) handleImageFile(selected);
                            e.target.value = '';
                          }}
                        />
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#065F46] flex items-center justify-center mb-2">
                          {uploadingImage ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <UploadCloud className="w-5 h-5" />
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-700">
                          {isDragging ? 'Drop image here' : 'Drag & drop an image here, or click to browse'}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">PNG, JPG, WEBP up to 10MB</p>
                      </label>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submittingPackage || uploadingImage}
                    className="w-full flex items-center justify-center gap-2 bg-[#065F46] hover:bg-[#054d38] text-white py-3 rounded-xl font-bold text-xs shadow-md transition-all disabled:opacity-60"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{uploadingImage ? 'Uploading Image...' : submittingPackage ? 'Publishing...' : 'Publish Package'}</span>
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7">
                <div className="mb-4">
                  <h3 className="text-base font-extrabold text-slate-900">Published Packages</h3>
                  <p className="text-xs text-slate-400">Currently active on the home page</p>
                </div>

                <div className="border border-slate-200 rounded-2xl overflow-x-auto shadow-sm max-h-[460px] overflow-y-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
                      <tr className="text-[11px] font-bold text-slate-600 uppercase">
                        <th className="py-2.5 px-3">ID</th>
                        <th className="py-2.5 px-3">Package</th>
                        <th className="py-2.5 px-3">Category</th>
                        <th className="py-2.5 px-3">Price</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {packages.map((pkg) => (
                        <tr key={pkg.id} className="hover:bg-slate-50">
                          <td className="py-3 px-3 font-mono font-bold text-[#065F46]">{pkg.id}</td>
                          <td className="py-3 px-3">
                            <div className="font-bold text-slate-900">{pkg.title}</div>
                            <div className="text-[11px] text-slate-400">{pkg.location} • {pkg.duration}</div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                              {pkg.category}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-bold text-slate-800">৳{pkg.price?.toLocaleString('en-US')}</td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => handleDeletePackage(pkg.id)}
                              title="Delete package"
                              className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Admin Users (Add User ID & Password) */}
          {activeTab === 'users' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-2">
              <div className="lg:col-span-5">
                <div className="mb-4">
                  <h3 className="text-base font-extrabold text-slate-900">Add Admin Account</h3>
                  <p className="text-xs text-slate-400">Create a new User ID and Password for Admin Dashboard access</p>
                </div>

                <form onSubmit={handleCreateAdminUser} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">New User ID *</label>
                    <input
                      type="text"
                      required
                      value={newAdminId}
                      onChange={(e) => setNewAdminId(e.target.value)}
                      placeholder="e.g. manager@letswander.travel"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
                    <input
                      type="password"
                      required
                      minLength={4}
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      placeholder="Minimum 4 characters"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password *</label>
                    <input
                      type="password"
                      required
                      minLength={4}
                      value={confirmAdminPassword}
                      onChange={(e) => setConfirmAdminPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#065F46] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={creatingAdmin}
                    className="w-full flex items-center justify-center gap-2 bg-[#065F46] hover:bg-[#054d38] text-white py-3 rounded-xl font-bold text-xs shadow-md transition-all disabled:opacity-60"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{creatingAdmin ? 'Creating Account...' : 'Create Admin Account'}</span>
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7">
                <div className="mb-4">
                  <h3 className="text-base font-extrabold text-slate-900">Authorized Admin Accounts</h3>
                  <p className="text-xs text-slate-400">Passwords are encrypted before saving to the database</p>
                </div>

                <div className="border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 uppercase border-b border-slate-200">
                        <th className="py-3 px-4">User ID</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Created At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {adminUsers.map((u) => (
                        <tr key={u.userId} className="hover:bg-slate-50">
                          <td className="py-3.5 px-4 font-mono font-bold text-[#065F46]">{u.userId}</td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">{u.createdAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>

      </main>
    </div>
  );
}
