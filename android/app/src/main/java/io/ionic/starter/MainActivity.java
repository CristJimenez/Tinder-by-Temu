package io.ionic.starter;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

import Plugins.ChatPlugin.ChatPlugin;
import Plugins.FilePickerPlugin.FilePickerPlugin;
import Plugins.MatchingPlugin.MatchingPlugin;

public class MainActivity extends BridgeActivity {
  @Override
  protected void onCreate(Bundle savedInstanceState) {
    registerPlugin(ChatPlugin.class);
    registerPlugin(FilePickerPlugin.class);
    registerPlugin(MatchingPlugin.class);
    super.onCreate(savedInstanceState);
  }
}
