import { useEffect, useState } from "react";
import { userApi } from "@/api/user";
import { UserProfile } from "@/api/types/user";

export const ProfilePage = () => {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saveMsg, setSaveMsg] = useState("");

    // Form States
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [marketingOptIn, setMarketingOptIn] = useState(false);

    // Password Change State
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [passwordMsg, setPasswordMsg] = useState<string | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await userApi.getProfile();
                setProfile(data);
                setFirstName(data.first_name);
                setLastName(data.last_name);
                setPhoneNumber(data.phone_number || "");
                setMarketingOptIn(data.marketing_opt_in);
            } catch (err) {
                console.error("Failed to load profile", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        setSaveMsg("");
        try {
            await userApi.updateProfile({
                first_name: firstName,
                last_name: lastName,
                phone_number: phoneNumber,
                marketing_opt_in: marketingOptIn
            });
            setSaveMsg("Profile updated successfully!");
            setTimeout(() => setSaveMsg(""), 3000);
        } catch (err) {
            console.error("Failed to update profile", err);
            setSaveMsg("Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordChange = async () => {
        if (!oldPassword || !newPassword) return;
        setPasswordMsg("Updating password...");
        try {
            await userApi.changePassword({
                old_password: oldPassword,
                new_password: newPassword
            });
            setPasswordMsg("Success! Password updated.");
            setOldPassword("");
            setNewPassword("");
            setTimeout(() => setPasswordMsg(null), 3000);
        } catch (err: any) {
            console.error("Failed to change password", err);
            setPasswordMsg(err.response?.data?.old_password?.[0] || err.response?.data?.new_password?.[0] || "Failed to update password.");
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center p-12">
                <div className="w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Account Information</h2>
            </div>

            {/* Name & Phone Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2">First Name</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:border-brand-500"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2">Last Name</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:border-brand-500"
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 mb-2">Phone Number</label>
                    <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+1 234 567 8900"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:border-brand-500"
                    />
                </div>
            </div>

            {/* Email Field */}
            <div>
                <label className="block text-xs font-bold text-slate-500 mb-2">Email</label>
                <div className="relative">
                    <input
                        type="email"
                        value={profile?.email || ""}
                        readOnly
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:outline-none"
                    />
                    <div className="absolute right-3 top-3 text-slate-400">
                        🔒
                    </div>
                </div>
                <div className="flex justify-between mt-1 px-1">
                    <span className="text-xs text-slate-400">Email cannot be changed directly.</span>
                    {/* Removed 'Change' button as it's typically complex to change email safely without more flows */}
                    {/* <button className="text-sm text-brand-500 font-bold hover:underline">Contact Support</button> */}
                </div>
            </div>

            {/* Change Password Section */}
            <div className="border-t border-slate-200 pt-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Change Password</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">Current Password</label>
                        <input
                            type="password"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:border-brand-500"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold focus:outline-none focus:border-brand-500"
                        />
                    </div>
                </div>

                {passwordMsg && (
                    <div className={`mt-3 text-sm font-medium ${passwordMsg.includes('Success') ? 'text-green-600' : 'text-red-500'}`}>
                        {passwordMsg}
                    </div>
                )}

                <div className="mt-4 text-right">
                    <button
                        onClick={handlePasswordChange}
                        disabled={!oldPassword || !newPassword}
                        className="px-6 py-2 border border-slate-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-slate-50 disabled:opacity-50"
                    >
                        Update Password
                    </button>
                </div>
            </div>

            {/* Notifications */}
            <div className="flex items-center gap-3 pt-4">
                <input
                    type="checkbox"
                    id="marketing"
                    checked={marketingOptIn}
                    onChange={(e) => setMarketingOptIn(e.target.checked)}
                    className="w-5 h-5 text-brand-500 rounded focus:ring-brand-500 border-gray-300"
                />
                <label htmlFor="marketing" className="text-sm font-bold text-slate-600">
                    I would like to receive notifications, promotional offers, and other emails from iRoamly.
                </label>
            </div>

            {/* Save Button */}
            <div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-8 py-3 bg-brand-500 text-white rounded-lg font-bold hover:bg-brand-600 transition-colors disabled:opacity-50 shadow-lg shadow-brand-500/20"
                >
                    {saving ? "Saving..." : "Save Changes"}
                </button>
                {saveMsg && (
                    <span className="ml-4 text-sm font-medium text-green-600">{saveMsg}</span>
                )}
            </div>

            {/* Delete Account */}
            <div className="pt-8 border-t border-slate-200">
                <h3 className="text-lg font-bold text-slate-700 mb-2">Delete Account</h3>
                <p className="text-sm text-slate-500 mb-4">
                    If you wish to delete your account permanently, please contact our support team. This action is irreversible.
                </p>
                <a
                    href="mailto:support@universalesim.com?subject=Account Deletion Request"
                    className="inline-block px-6 py-2 border border-red-200 text-red-500 rounded-lg font-bold hover:bg-red-50 transition-colors"
                >
                    Contact Support to Delete
                </a>
            </div>
        </div>
    );
};
