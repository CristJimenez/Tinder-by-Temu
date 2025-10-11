package Plugins.ChatPlugin;

import android.content.Intent;

import androidx.activity.result.ActivityResult;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import views.ChatActivity;

@CapacitorPlugin(name = "ChatPlugin")

public class ChatPlugin extends Plugin {

  @PluginMethod()
  public void execute(PluginCall call) {
    Intent myView = new Intent(getActivity(), ChatActivity.class);
    myView.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
    myView.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);
    startActivityForResult(call, myView, "myPluginCallback");
  }

  @ActivityCallback()
  public void myPluginCallback(PluginCall call, ActivityResult result) {
    call.resolve();
  }
}
