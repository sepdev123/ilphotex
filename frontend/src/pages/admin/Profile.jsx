import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import ProfileSettings from '../../components/ui/ProfileSettings';

export default function Profile() {
    const { user, updateUser } = useAuth();
    const [profile, setProfile] = useState(user || {});

    useEffect(() => {
        api.get('/auth/profile').then((response) => setProfile(response.data.user)).catch(() => setProfile(user || {}));
    }, [user]);

    const saveProfile = (nextProfileOrUpdater) => {
        setProfile((current) => {
            const nextProfile = typeof nextProfileOrUpdater === 'function' ? nextProfileOrUpdater(current) : nextProfileOrUpdater;
            updateUser?.(nextProfile);
            return nextProfile;
        });
    };

    return <div className="p-6 lg:p-8"><div className="mx-auto max-w-6xl"><ProfileSettings profile={profile} setProfile={saveProfile} endpoint="/auth/profile" accountLabel="Administrator account" /></div></div>;
}
