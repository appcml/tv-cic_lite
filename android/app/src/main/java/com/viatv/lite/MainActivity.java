package com.viatv.lite;

import android.app.PictureInPictureParams;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.util.Rational;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.annotation.NonNull;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private volatile boolean isVideoPlaying = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().getDecorView().setBackgroundColor(Color.parseColor("#0B0F17"));

        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            webView.setBackgroundColor(Color.parseColor("#0B0F17"));

            WebSettings settings = webView.getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);

            webView.addJavascriptInterface(new ViaTvJsBridge(), "ViaTVNative");
        }
    }

    private boolean isPipFeatureSupported() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            return false;
        }
        return getPackageManager().hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE);
    }

    private PictureInPictureParams buildPipParams(boolean autoEnter) {
        PictureInPictureParams.Builder builder = new PictureInPictureParams.Builder()
            .setAspectRatio(new Rational(16, 9));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            builder.setAutoEnterEnabled(autoEnter);
        }
        return builder.build();
    }

    private void syncAutoPipParams() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && isPipFeatureSupported()) {
            try {
                setPictureInPictureParams(buildPipParams(isVideoPlaying));
            } catch (Exception ignored) {
                // Algunos dispositivos TV Box sin soporte completo de PiP ignoran este ajuste
            }
        }
    }

    private void enterPipModeIfPossible() {
        if (!isPipFeatureSupported()) {
            return;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N && isInPictureInPictureMode()) {
            return;
        }
        try {
            enterPictureInPictureMode(buildPipParams(isVideoPlaying));
        } catch (Exception ignored) {
            // No bloquear si el launcher del BoxTV no soporta PiP
        }
    }

    @Override
    protected void onUserLeaveHint() {
        super.onUserLeaveHint();
        if (isVideoPlaying) {
            enterPipModeIfPossible();
        }
    }

    @Override
    public void onPause() {
        super.onPause();
        // Mantener el reproductor activo dentro de la ventana flotante PiP
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N && isInPictureInPictureMode()) {
            if (this.bridge != null && this.bridge.getWebView() != null) {
                WebView webView = this.bridge.getWebView();
                webView.onResume();
                webView.resumeTimers();
            }
        }
    }

    @Override
    public void onPictureInPictureModeChanged(
        boolean isInPictureInPictureMode,
        @NonNull Configuration newConfig
    ) {
        super.onPictureInPictureModeChanged(isInPictureInPictureMode, newConfig);

        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            if (isInPictureInPictureMode) {
                webView.onResume();
                webView.resumeTimers();
            }
            final String js =
                "window.dispatchEvent(new CustomEvent('viatv-pip-change',{detail:{active:" +
                (isInPictureInPictureMode ? "true" : "false") +
                "}}));";
            webView.post(() -> webView.evaluateJavascript(js, null));
        }
    }

    private class ViaTvJsBridge {

        @JavascriptInterface
        public boolean isPipSupported() {
            return isPipFeatureSupported();
        }

        @JavascriptInterface
        public void setPlaying(final boolean playing) {
            isVideoPlaying = playing;
            runOnUiThread(() -> syncAutoPipParams());
        }

        @JavascriptInterface
        public void enterPip() {
            runOnUiThread(() -> enterPipModeIfPossible());
        }
    }
}
