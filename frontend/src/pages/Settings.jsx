
import { useState } from "react";

const DEFAULT_SETTINGS = {
  name: "",
  jobRole: "Full Stack Developer",
  location: "Remote",
  notifications: true,
  weeklyReport: false,
};

function getSavedSettings() {
  try {
    const saved = localStorage.getItem("jobtrack-settings");

    return saved
      ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
      : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function Settings() {
  const [settings, setSettings] = useState(getSavedSettings);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function updateSetting(field, value) {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSaved(false);
    setError("");
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        "jobtrack-settings",
        JSON.stringify(settings)
      );

      setSaved(true);
      setError("");
    } catch {
      setError("Unable to save settings on this device.");
      setSaved(false);
    }
  }

  return (
    <div className="settings-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE / SETTINGS</p>
          <h1>Settings</h1>
          <p className="subtitle">
            Manage your profile and application preferences.
          </p>
        </div>
      </div>

      {/* Profile */}
      <section className="settings-card">
        <div className="settings-card-heading">
          <h2>Profile Information</h2>
          <p>Customize your display name.</p>
        </div>

        <div className="profile-settings">
          <div className="settings-avatar">
            {settings.name.trim().charAt(0).toUpperCase() || "U"}
          </div>

          <div>
            <h3>{settings.name || "JobTrack User"}</h3>
            <p>Personal Account</p>
          </div>
        </div>

        <div className="settings-form-grid">
          <label>
            Display Name
            <input
              type="text"
              value={settings.name}
              placeholder="Enter your name"
              onChange={(e) =>
                updateSetting("name", e.target.value)
              }
            />
          </label>
        </div>

        <p className="settings-note">
          Account email and password management will be connected
          to your backend in a later update.
        </p>
      </section>

      {/* Job preferences */}
      <section className="settings-card">
        <div className="settings-card-heading">
          <h2>Job Preferences</h2>
          <p>Customize your job search preferences.</p>
        </div>

        <div className="settings-form-grid">
          <label>
            Preferred Job Role
            <input
              value={settings.jobRole}
              onChange={(e) =>
                updateSetting("jobRole", e.target.value)
              }
            />
          </label>

          <label>
            Preferred Location
            <select
              value={settings.location}
              onChange={(e) =>
                updateSetting("location", e.target.value)
              }
            >
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </label>
        </div>
      </section>

      {/* Notifications */}
      <section className="settings-card">
        <div className="settings-card-heading">
          <h2>Notifications</h2>
          <p>Choose your notification preferences.</p>
        </div>

        <div className="setting-toggle-row">
          <div>
            <h3>Application Notifications</h3>
            <p>Enable application-related notification preferences.</p>
          </div>

          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={(e) =>
              updateSetting("notifications", e.target.checked)
            }
          />
        </div>

        <div className="setting-toggle-row">
          <div>
            <h3>Weekly Summary</h3>
            <p>Enable your weekly job search summary preference.</p>
          </div>

          <input
            type="checkbox"
            checked={settings.weeklyReport}
            onChange={(e) =>
              updateSetting("weeklyReport", e.target.checked)
            }
          />
        </div>

        <p className="settings-note">
          These are saved preferences. Actual notifications are not
          connected yet.
        </p>
      </section>

      {/* Save */}
      <div className="settings-actions">
        {saved && (
          <span className="save-message">
            Preferences saved successfully!
          </span>
        )}

        {error && (
          <span className="save-message">
            {error}
          </span>
        )}

        <button className="btn-primary" onClick={saveSettings}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default Settings;
